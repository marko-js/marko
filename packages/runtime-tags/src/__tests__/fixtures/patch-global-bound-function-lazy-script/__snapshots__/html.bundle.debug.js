// lazy.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = [[]];
_shells({ "__tests__/lazy.marko": "__tests__/lazy.marko," });
var lazy_default = _template("__tests__/lazy.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const theme = _resume_scoped(function() {
		return $global$1.theme;
	}, "__tests__/lazy.marko/fn/$theme#0", $scope0_id);
	_fill_global_subscribe("__tests__/lazy.marko/global/$global_theme#2", $scope0_id);
	_script($scope0_id, "__tests__/lazy.marko/effect/theme#1", 0, 1);
	_scope($scope0_id, { theme }, "__tests__/lazy.marko", 0, { theme: "1:8" }) || _patch_write($scope0_id, "PatchMarkedWrite:theme", theme);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<i> </i>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `b%/${_w0}&bD l`)("");
const $Lazy_withLoadAssets = withLoadAssets(() => lazy_default, "__tests__/lazy.marko", flush, "ready:__tests__/lazy.marko", [{
	type: "on-click",
	selector: "body"
}]);
const $setup = [
	[],
	[],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b%/${_w0}&bD l`)("")};${((_w0) => `<!><!>${_w0}<i> </i>`)("")}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	$Lazy_withLoadAssets({});
	_patch_child_end();
	_html(`<i>${_text_mark($scope0_id, "#text/2", input.other, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
