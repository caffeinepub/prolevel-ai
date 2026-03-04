import Time "mo:core/Time";
import List "mo:core/List";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  type VideoID = Text;
  type UserID = Principal;

  type VideoStatus = { #pending; #analyzing; #complete };

  type WeakSpot = {
    bodyPart : Text;
    riskScore : Nat; // 0-100
  };

  type AnalysisResult = {
    energyScore : Nat; // 0-100
    recoveryTimeEstimate : Nat; // hours
    weakSpots : [WeakSpot];
    benchmarkScore : Nat; // 0-100
  };

  type VideoRecord = {
    id : VideoID;
    title : Text;
    sportType : Text;
    uploadTimestamp : Time.Time;
    status : VideoStatus;
    blob : Storage.ExternalBlob;
    analysis : ?AnalysisResult;
    owner : UserID;
  };

  type Profile = {
    name : Text;
    sport : Text;
    performanceHistory : [AnalysisResult];
  };

  module Profile {
    public func compare(p1 : Profile, p2 : Profile) : Order.Order {
      Text.compare(p1.name, p2.name);
    };
  };

  let videos = Map.empty<VideoID, VideoRecord>();
  let profiles = Map.empty<UserID, Profile>();

  public shared ({ caller }) func submitVideo(title : Text, sportType : Text, blob : Storage.ExternalBlob) : async VideoID {
    let videoId = title;
    let videoRecord : VideoRecord = {
      id = videoId;
      title;
      sportType;
      uploadTimestamp = Time.now();
      status = #pending;
      blob;
      analysis = null;
      owner = caller;
    };
    videos.add(videoId, videoRecord);
    videoId;
  };

  public query ({ caller }) func getUserVideos() : async [VideoRecord] {
    videos.values().toArray().filter(
      func(video) {
        video.owner == caller;
      }
    );
  };

  public query ({ caller }) func getAnalysis(videoId : VideoID) : async ?AnalysisResult {
    switch (videos.get(videoId)) {
      case (null) { null };
      case (?video) { video.analysis };
    };
  };

  public shared ({ caller }) func updateAnalysis(videoId : VideoID, analysis : AnalysisResult) : async () {
    switch (videos.get(videoId)) {
      case (null) { Runtime.trap("Video not found") };
      case (?video) {
        let updatedVideo : VideoRecord = {
          video with
          status = #complete;
          analysis = ?analysis;
        };
        videos.add(videoId, updatedVideo);
      };
    };
  };

  public shared ({ caller }) func registerProfile(name : Text, sport : Text) : async () {
    if (profiles.containsKey(caller)) {
      Runtime.trap("Profile already exists");
    };
    let profile : Profile = {
      name;
      sport;
      performanceHistory = [];
    };
    profiles.add(caller, profile);
  };

  public query ({ caller }) func getProfile() : async Profile {
    switch (profiles.get(caller)) {
      case (?profile) { profile };
      case (null) { Runtime.trap("Profile not found") };
    };
  };

  public query ({ caller }) func getAllProfiles() : async [Profile] {
    profiles.values().toArray().sort();
  };
};
