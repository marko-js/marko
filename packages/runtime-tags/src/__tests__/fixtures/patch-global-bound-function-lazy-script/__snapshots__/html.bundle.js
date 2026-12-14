// lazy.marko
const $setup$1 = [[]];
_shells({ a: "a," });
var lazy_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const theme = _resume_scoped(function() {
		return $global$1.theme;
	}, "a0", $scope0_id);
	_fill_global_subscribe("a1", $scope0_id);
	_script($scope0_id, "a2", 0, 1);
	_scope($scope0_id, { a: theme }) || _patch_write($scope0_id, "xa", theme);
});

// template.marko
const $Lazy_withLoadAssets = withLoadAssets(() => lazy_default, "a", flush, "_a", [{
	type: "on-click",
	selector: "body"
}]);
const $setup = [
	[],
	[],
	["b>", $setup$1]
];
_shells({ b: [$setup, `;${((_w0) => `b%/${_w0}&bD l`)("")};${((_w0) => `<!><!>${_w0}<i> </i>`)("")}`] });
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	$Lazy_withLoadAssets({});
	_patch_child_end();
	_html(`<i>${_text_mark($scope0_id, "c", input.other, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
