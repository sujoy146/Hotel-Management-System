var pageNum = 1;
var pageSize = 8;
var l;

$(document).ready(function () {
	getroomList();
	$("#pre").on('click', function () {
		getPre();
	});
	$("#next").on('click', function () {
		getNext();
	});
	$("input").filter("#setRoomBtn").on('click', function () {
		setRoomajax();
	});

	$("input").filter("#addRoomBtn").on('click', function () {
		addRoom();
	});
})

// Check if object/JSON is empty → return 1 if empty, 0 if not
function isEmptyObject(e) {
	var t;
	for (t in e)
		return 0;
	return 1;
}

// Check if string is empty → return 1 if empty, 0 if not
function isEmptyString(str) {
	if (str == 'null' || str == '')
		return 1;
	return 0;
}

var list;
function getroomList() {
	$.ajax({
		type: "post",
		url: "../room/getRoom.do",
		dataType: "JSON",
		data: {
			"state": "-1",
			"type": "-1",
			"pageNum": pageNum,
			"pageSize": pageSize
		},
		success: function (data) {
			if (isEmptyObject(data.List) && pageNum > 0) {
				pageNum = pageNum - 1;
				getroomList();
			}
			else {
				list = data.List;
				var power = " ";
				var htmlStr = " ";
				var btnStr = " ";
				var state = " ";
				var type = " ";
				l = 0;
				$("#pre").css("display", "block");
				$("#next").css("display", "block");
				$("#roomList").empty();
				$("#roomList").append("<tr><th>Location</th><th>Price</th><th>Status</th><th>Type</th><th>Action</th></tr>")
				for (i in list) {
					if (list[i].state == "0") {
						state = "Disabled";
						btnStr = "<input type=\"button\" class=\"btn btn-info\" data-roomid=\"" + list[i].roomid + "\" id=\"setStart\" value=\"Enable\"> <input type=\"button\" class=\"btn btn-success\"  data-toggle=\"modal\" data-target=\"#alterRoom\"  data-roomid=\"" + list[i].roomid + "\" id=\"setRoom\" value=\"Edit\"> <input type=\"button\" class=\"btn btn-danger\" data-roomid=\"" + list[i].roomid + "\" value=\"Delete\" id=\"delRoom\">";
					}
					else if (list[i].state == "1") {
						state = "Available";
						btnStr = "<input type=\"button\" class=\"btn btn-info\" data-roomid=\"" + list[i].roomid + "\" id=\"setStop\" value=\"Disable\"> <input type=\"button\" class=\"btn btn-success\"  data-toggle=\"modal\" data-target=\"#alterRoom\"  data-roomid=\"" + list[i].roomid + "\" id=\"setRoom\" value=\"Edit\"> <input type=\"button\" class=\"btn btn-danger\" data-roomid=\"" + list[i].roomid + "\" value=\"Delete\" id=\"delRoom\">";
					}
					else if (list[i].state == "2") {
						state = "Booked (Occupied)";
						btnStr = "<input type=\"button\" class=\"btn btn-success\"  data-toggle=\"modal\" data-target=\"#alterRoom\"  data-roomid=\"" + list[i].roomid + "\" id=\"setRoom\" value=\"Edit\">";
					}
					else {
						state = "Pending Cleaning";
						btnStr = "<input type=\"button\" class=\"btn btn-info\" data-roomid=\"" + list[i].roomid + "\" id=\"setStop\" value=\"Disable\"> <input type=\"button\" class=\"btn btn-success\"  data-toggle=\"modal\" data-target=\"#alterRoom\"  data-roomid=\"" + list[i].roomid + "\" id=\"setRoom\" value=\"Edit\"> <input type=\"button\" class=\"btn btn-danger\" data-roomid=\"" + list[i].roomid + "\" value=\"Delete\" id=\"delRoom\">";
					}

					if (list[i].type == "1")
						type = "Single";
					else if (list[i].type == "2")
						type = "Double";
					else if (list[i].type == "3")
						type = "Queen";
					else
						type = "Suite"

					htmlStr = "<tr data-roomid=\"" + list[i].roomid + "\"><td>" + list[i].local + "</td><td>" + list[i].money + "</td><td>" + state + "</td><td>" + type + "</td><td>" + btnStr + "</td></tr>";
					$("#roomList").append(htmlStr);
					l++;
				}
				if (pageNum == "1") $("#pre").css("display", "none");
				if (pageSize > l) $("#next").css("display", "none");
				btnOn();
			}
		},
		error: function () {
			alert("Error retrieving room list")
		}
	})
}

function btnOn() {
	$("input").filter("#delRoom").on('click', function (event) {
		delRoom(event);
	});
	$("input").filter("#setPageBtn").on('click', function () {
		setPage();
	})
	$("input").filter("#setStop").on('click', function (event) {
		setState(event, "0");
	});
	$("input").filter("#setStart").on('click', function (event) {
		setState(event, "1");
	});
	$("input").filter("#setRoom").on('click', function (event) {
		setRoom(event);
	});
}

function getPre() {
	pageNum = pageNum - 1;
	getroomList();
}

function getNext() {
	pageNum = pageNum + 1;
	getroomList();
}

function setRoom(event) {
	var roomid = $(event.target).data("roomid");
	var info;
	for (i in list) {
		if (list[i].roomid == roomid) {
			info = list[i];
		}
	}
	$("#reinputLocal").val(info.local);
	$("#reinputPrice").val(info.money);
	$("#reinputType").val(info.type);
	$("#reinputid").val(roomid);
}

function setRoomajax() {
	$.ajax({
		type: "POST",
		url: "../room/updateRoom.do",
		dataType: "JSON",
		data: {
			"roomid": $("#reinputid").val(),
			"money": $("#reinputPrice").val(),
			"type": $("#reinputType").val(),
			"local": $("#reinputLocal").val()
		},
		success: function (data) {
			if (data.code == 0) {
				alert("Update successful");
				$("#reinputLocal").val("");
				$("#reinputPrice").val("");
				$("#reinputType").val("");
				$("#reinputid").val("");
				$('#alterRoom').modal('toggle');
				getroomList();
			}
			else {
				alert("Update failed");
				getroomList();
			}
		},
		error: function () {
			alert("Error updating room info");
		}
	})
}

function setState(event, alter) {
	var roomid = $(event.target).data("roomid");
	$.ajax({
		type: "POST",
		url: "../room/updateRoom.do",
		dataType: "JSON",
		data: {
			"roomid": roomid,
			"state": alter
		},
		success: function (data) {
			if (data.code == 0) {
				alert("Update successful");
				getroomList();
			}
			else
				alert("Update failed")
		},
		error: function () {
			alert("Error updating room state");
		}
	})
}

function setPage() {
	if ($("#inputPage").val() < 0 || $("#inputPage").val() == 0)
		alert("Please enter a valid page number");
	else {
		pageNum = $("#inputPage").val();
		getroomList();
	}
}

function delRoom(event) {
	var roomid = $(event.target).data("roomid");
	$.ajax({
		type: "POST",
		url: "../room/delRoom.do",
		dataType: "JSON",
		data: {
			"roomid": roomid
		},
		success: function (data) {
			if (data.code == 0) {
				alert("Delete successful");
				if (l == 1)
					pageNum = pageNum - 1;
				getroomList();
			}
			else
				alert("Delete failed")
		},
		error: function () {
			alert("Error deleting room");
		}
	})
}

function addRoom() {
	if (isEmptyString($("#inputLocal").val()) || isEmptyString($("#inputLocal").val()) || isEmptyString($("#inputType").val()))
		alert("Please fill in all fields");
	else {
		$.ajax({
			type: "POST",
			url: "../room/addRoom.do",
			dataType: "JSON",
			data: {
				"local": $("#inputLocal").val(),
				"money": $("#inputPrice").val(),
				"state": "1",
				"type": $("#inputType").val()
			},
			success: function (data) {
				if (data.code == 0) {
					alert("Added successfully");
					$('#addRoom').modal('toggle');
					$("#inputLocal").val(" ");
					$("#inputPrice").val(" ");
					$("#inputType").val(" ");
					getroomList();
				}
				else {
					alert("Add failed");
					window.location.reload();
				}
			},
			error: function () {
				alert("Error adding room");
			}
		})
	}
}
