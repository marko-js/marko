// tags/user-label.marko
const $template$1 = "<p> </p>";
const $walks$1 = " D l";
const $setup$1 = [[], ["__tests__/tags/user-label.marko_0_$global_user#5/script"]];
_shells({ "__tests__/tags/user-label.marko": "__tests__/tags/user-label.marko !__tests__/tags/user-label.marko_0_$global_user#5/script; D ;<p> </p>" });
var user_label_default = _template("__tests__/tags/user-label.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $uf__input_show = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const name = $global$1.user;
	_html(`<p>${_text_mark($scope0_id, "#text/1", input.show ? name : "hidden", 1, (2 | $uf__input_show) << 1, 0)}</p>${_el_mark($scope0_id, "#p/0")}`);
	_fill_global_subscribe("__tests__/tags/user-label.marko_0_$global_user#5", $scope0_id);
	_script($scope0_id, "__tests__/tags/user-label.marko_0_$global_user#5/script");
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_show) << 1, 0) && _patch_write($scope0_id, "PatchWrite:input_show", input.show, 1);
	_patch_render($scope0_id, "__tests__/tags/user-label.marko_0_input_show#4_name#5/setup", "name", (2 | $uf__input_show) << 1, 0);
	_scope($scope0_id, {
		input_show: ($ui__input_show || _unfilled_if()) && input.show,
		name: $ui__input_show && name
	}, "__tests__/tags/user-label.marko", 0, {
		input_show: ["input.show"],
		name: "1:8"
	}) || $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:name", name);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}<!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&%c`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&%c`)($walks$1)};${((_w0) => `<button>toggle</button>${_w0}<!><!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	user_label_default({ show: input.show });
	_patch_child_end();
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/0", 1);
			user_label_default({ show: open });
			_patch_child_end();
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#6/fill", open);
	_scope($scope0_id, {
		open,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
