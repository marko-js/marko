// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	let msg = `source ${n}`;
	const $sendFn = _resume_scoped(function() {
		msg = "";
	}, "__tests__/template.marko_0/sendFn2", $scope0_id);
	let [send] = _action($scope0_id, "__tests__/template.marko_0_$pattern#8/action");
	_html(`<form><input${_attr_input_value($scope0_id, "#input/1", msg, _resume_scoped((_new_msg) => msg = _new_msg, "__tests__/template.marko_0/valueChange", $scope0_id))}>${_el_mark($scope0_id, "#input/1")}<button>send</button></form>${_el_mark($scope0_id, "#form/0")}<p>${_text_mark($scope0_id, "#text/2", msg)}</p><button class=source>source</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		n,
		msg,
		$sendFn,
		send
	}, "__tests__/template.marko", 0, {
		n: "1:6",
		msg: "2:8",
		$sendFn: 0,
		send: "3:10",
		"ControlledHandler:#input/1": ["valueChange"]
	});
}, 1);
