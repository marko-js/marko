// tags/picker.marko
const $template$1 = "<button>load</button><ul></ul>";
const $walks$1 = " b b";
const $setup$1 = [[], ["__tests__/tags/picker.marko/effect#1"]];
_shells({ "__tests__/tags/picker.marko": "^__tests__/tags/picker.marko !__tests__/tags/picker.marko/effect#1; b ;<button>load</button><ul></ul>" });
var picker_default = _template("__tests__/tags/picker.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_refreshing__OR__input_refreshingChange = _unfilled_if($scope0_reason, 0), $fg__input_refreshing = _filled_guard($scope0_reason, 1), $fg__input_refreshingChange = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let refreshing = input.refreshing;
	let catalog = null;
	const load = _resume_scoped(async (refresh) => {
		if (refresh) refreshing = true;
		catalog = ["a", "b"];
		if (refresh) refreshing = false;
	}, "__tests__/tags/picker.marko/fn/$load#0", $scope0_id);
	const $return = load;
	_html(`<button>load</button>${_el_mark($scope0_id, "#button/0")}<ul>`);
	_for_of(catalog || [], (item) => {
		const $scope1_id = _scope_id();
		_html(`<li>${_text_mark($scope1_id, "#text/0", item)}</li>`);
		_scope($scope1_id, {}, "__tests__/tags/picker.marko", "10:6");
	}, 0, $scope0_id, "#ul/1", 1, 1, 1, "</ul>", 1);
	_script($scope0_id, "__tests__/tags/picker.marko/effect#1");
	_patch_write($scope0_id, "PatchWrite:load", load, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/picker.marko/setup/input_refreshing+input_refreshingChange#4", (($fg__input_refreshing ? " input_refreshing" : "") + ($fg__input_refreshingChange ? " input_refreshingChange" : "")).slice(1), $scope0_reason, 0);
	const $refreshingChange = input.refreshingChange || void 0;
	$scope0_page || _patch_let($scope0_id, "__tests__/tags/picker.marko/fill/refreshing#2", {}, $refreshingChange, $scope0_reason, 1);
	_patch_bind($scope0_id, "PatchWrite:TagVariableChange:refreshing", $refreshingChange);
	_patch_let($scope0_id, "__tests__/tags/picker.marko/fill/catalog#3", catalog);
	_scope($scope0_id, {
		input_refreshing: _write_if($scope0_reason, 2) && $ui__input_refreshing__OR__input_refreshingChange && input.refreshing,
		input_refreshingChange: _write_if($scope0_reason, 1) && $ui__input_refreshing__OR__input_refreshingChange && input.refreshingChange,
		load,
		"TagVariableChange:refreshing": $refreshingChange
	}, "__tests__/tags/picker.marko", 0, {
		input_refreshing: ["input.refreshing"],
		input_refreshingChange: ["input.refreshingChange"],
		load: "3:8",
		"TagVariableChange:refreshing": ["refreshingChange", "1:6"]
	}) || ($fg__input_refreshing && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_refreshing", input.refreshing, !_server_guard($scope0_reason, 1)), $fg__input_refreshingChange && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_refreshingChange", input.refreshingChange, !_server_guard($scope0_reason, 2)));
	return $return;
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<p> </p><button id=outer>outer</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&D l b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#1"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `0${_w0}&D l b`)($walks$1)};${((_w0) => `${_w0}<p> </p><button id=outer>outer</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let busy = false;
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	let refresh = picker_default({ refreshingChange: _resume_scoped(function(v) {
		busy = v;
	}, "__tests__/template.marko/fn/$refreshingChange#0", $scope0_id) });
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "#text/2", busy ? "busy" : "idle", 1, 0, 0)}</p><button id=outer>outer</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_patch_write($scope0_id, "PatchWrite:refresh", refresh, 1);
	_scope($scope0_id, {
		refresh,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { refresh: "2:9" });
}, 1);
