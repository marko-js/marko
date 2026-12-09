// tags/grid.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/grid.marko": "__tests__/tags/grid.marko;b%;<!><!><!>",
	"__tests__/tags/grid.marko_1*shell": "__tests__/tags/grid.marko_1*shell;b%;<!><!><!>",
	"__tests__/tags/grid.marko_2*shell": "__tests__/tags/grid.marko_2*shell; ;<i></i>"
});
var grid_default = _template("__tests__/tags/grid.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_rows = _unfilled_if($scope0_reason, 1), $fg__input_cols = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_for_of(input.rows, (row, r) => {
		const $scope1_id = _scope_id();
		_for_of(input.cols, (col, c) => {
			const $scope2_id = _scope_id();
			_html(`<i${_attr("data-r", r, $scope2_id, "#i/0", $scope0_reason, 1)}${_attr("data-c", c, $scope2_id, "#i/0", $scope0_reason, 2)}></i>${_el_mark($scope2_id, "#i/0", _write_guard($scope0_reason, 0))}`);
			_scope($scope2_id, {}, "__tests__/tags/grid.marko", "6:4");
		}, 0, $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/grid.marko_2*shell", $scope0_reason, 2);
		_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/tags/grid.marko_1_input_cols#0:4/setup");
		_scope($scope1_id, {
			"#LoopKey": _unfilled_if($scope0_reason, 2) && r,
			_: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id)
		}, "__tests__/tags/grid.marko", "5:2", { "#LoopKey": "5:11" });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/grid.marko_1*shell", $scope0_reason, 1);
	$fg__input_cols && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/tags/grid.marko_1_input_cols#0:4/setup", "input_cols");
	_scope($scope0_id, { input_cols: _write_if($scope0_reason, 1) && ($ui__input_rows || _unfilled_if($scope0_reason, 2)) && input.cols }, "__tests__/tags/grid.marko", 0, { input_cols: ["input.cols"] }) || $fg__input_cols && $ui__input_rows && _patch_write($scope0_id, "PatchMarkedWrite:input_cols", input.cols, !_server_guard($scope0_reason, 2));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<div>${_w0}</div><div>${_w1}</div>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `D/${_w0}&lD/${_w1}&l`)("b%c", "b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `D/${_w0}&lD/${_w1}&l`)("b%c", "b%c")};${((_w0, _w1) => `<div>${_w0}</div><div>${_w1}</div>`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	grid_default({
		rows: [1, 2],
		cols: [1]
	});
	_patch_child_end();
	_html("</div><div>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	grid_default({
		rows: input.rows,
		cols: input.cols
	});
	_patch_child_end();
	_html("</div>");
	_scope($scope0_id, {
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0);
}, 1);
