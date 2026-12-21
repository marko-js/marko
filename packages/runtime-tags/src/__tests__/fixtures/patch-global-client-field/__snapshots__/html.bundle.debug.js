// tags/user-label.marko
const $template$1 = "<p> </p><button>log</button>";
const $walks$1 = "D l b";
const $setup$1 = [[], ["__tests__/tags/user-label.marko/effect#0"]];
_shells({ "__tests__/tags/user-label.marko": "__tests__/tags/user-label.marko !__tests__/tags/user-label.marko/effect#0;D l ;<p> </p><button>log</button>" });
var user_label_default = _template("__tests__/tags/user-label.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.show ? $global$1.user : "hidden", 1, (2 | _updates_from($scope0_reason, 0)) << 1, 0)}</p><button>log</button>${_el_mark($scope0_id, "#button/1")}`);
	_fill_global_subscribe("__tests__/tags/user-label.marko/global/$global_user#1", $scope0_id, _client_guard($scope0_reason, 0));
	_script($scope0_id, "__tests__/tags/user-label.marko/effect#0");
	_scope($scope0_id, { input_show: input.show }, "__tests__/tags/user-label.marko", 0, { input_show: ["input.show"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<button>toggle</button>${_w0}${_w1}`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => ` b/${_w0}&/${_w1}&`)($walks$1, $walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => ` b/${_w0}&/${_w1}&`)($walks$1, $walks$1)};${((_w0, _w1) => `<button>toggle</button>${_w0}${_w1}`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	user_label_default({ show });
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/2", 1);
	user_label_default({ show: input.show });
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/show#1", show);
	_scope($scope0_id, {
		show,
		"#childScope/1": _existing_scope($childScope),
		"#childScope/2": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { show: "1:6" });
}, 1);
