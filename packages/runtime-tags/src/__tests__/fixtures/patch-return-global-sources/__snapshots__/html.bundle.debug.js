// name.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = [[]];
_shells({ "__tests__/name.marko": "^__tests__/name.marko," });
var name_default = _template("__tests__/name.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$2 = $global();
	const $return = $global$2.name;
	_fill_global_subscribe("__tests__/name.marko/global/$global_name#0", $scope0_id);
	return $return;
});

// value.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = [[]];
_shells({ "__tests__/value.marko": "^__tests__/value.marko," });
var value_default = _template("__tests__/value.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = input.p;
	return $return;
});

// template.marko
const $template = "<!><!><!><!><button><!>: <!> (<!>)</button>";
const $walks = "b1b1b1b D%c%c%l";
const $setup = [[], ["__tests__/template.marko/effect#3"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#3;b1b1b1b D%c%c%;<!><!><!><!><button><!>: <!> (<!>)</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cr__input_on = _client_renders($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const $inputonName_scope = _peek_scope_id();
	let name = _dynamic_tag($scope0_id, "#text/0", $cr__input_on ? 0 : input.on && name_default, {}, 2, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/1", $inputonName_scope, "__tests__/template.marko/var/name#0");
	const $globalvisibleValue_scope = _peek_scope_id();
	let value = _dynamic_tag($scope0_id, "#text/2", $global$1.visible && value_default, { p: $global$1.city }, 9, 0, 0, 1, void 0, void 0, 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/3", $globalvisibleValue_scope, "__tests__/template.marko/var/value#1");
	let n = 0;
	const $inputonValue_scope = _peek_scope_id();
	let count = _dynamic_tag($scope0_id, "#text/4", $cr__input_on ? 0 : input.on && value_default, { p: n }, 16, 0, 0, 1, void 0, void 0, void 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/5", $inputonValue_scope, "__tests__/template.marko/var/count#2");
	_html(`<button>${_text_mark($scope0_id, "#text/7", name, 1, (2 | _updates_from($scope0_reason, 0)) << 1, 0)}: ${_text_mark($scope0_id, "#text/8", value, 2, 4, 0)} (${_text_mark($scope0_id, "#text/9", count, 2)})</button>${_el_mark($scope0_id, "#button/6")}`);
	_fill_global_subscribe("__tests__/template.marko/global/$global_visible+$global_city#4", $scope0_id);
	_script($scope0_id, "__tests__/template.marko/effect#3");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on+n#6", $fg__input_on && "input_on");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#5", n);
	_scope($scope0_id, {
		input_on: input.on,
		n
	}, "__tests__/template.marko", 0, {
		input_on: ["input.on"],
		n: "5:6"
	}) || $fg__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 0));
}, 1);
