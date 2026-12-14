// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%;<!><!><!>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// template.marko
const $Box_content__walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $Box_content__template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content !__tests__/template.marko_2;D%c%l D ;<em><!> <!></em><button> </button>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_3*shell": [[
		[],
		[],
		[">#childScope/0>", [[""]]],
		[">#childScope/0>#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Box_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Box_content__template)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_x = _client_guard($scope0_reason, 2), $wi__input_x__OR__input_show = _write_if($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 3), $fg__input_n = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_x__closures = new Set();
	const Box = { content: _content("__tests__/template.marko_1*content", ({ n }) => {
		const $scope1_id = _scope_id();
		const $Box_content__n__closures = new Set();
		const $scope1_reason = _scope_reason(), $cg__n = _client_guard($scope1_reason, 0), $wi__n = _write_if($scope1_reason, 0);
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		wrap_default({ content: _content("__tests__/template.marko_2*content", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			let count = 0;
			_html(`<em>${_text_mark($scope2_id, "#text/0", input.x, _write_guard($scope0_reason, 2), $scope0_reason, 2)} ${_text_mark($scope2_id, "#text/1", n, _write_guard($scope1_reason, 0) * 2, $scope1_reason, 0)}</em><button>${_text_mark($scope2_id, "#text/3", count)}</button>${_el_mark($scope2_id, "#button/2")}`);
			_script($scope2_id, "__tests__/template.marko_2");
			$cg__input_x && _patch_render($scope2_id, "__tests__/template.marko_2_input_x#0:3/subscribe");
			$cg__n && _patch_render($scope2_id, "__tests__/template.marko_2_n#1:3/subscribe");
			_patch_let($scope2_id, "__tests__/template.marko_2_count#4/fill", count);
			_subscribe(_unfilled_if($scope1_reason, 0) && $Box_content__n__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_x__closures, _scope($scope2_id, {
				count,
				_: ($wi__input_x__OR__input_show || $wi__n) && _scope_with_id($scope1_id)
			}, "__tests__/template.marko", "2:4", { count: "4:10" }), $cg__input_x && "__tests__/template.marko_2_input_x#0:3/subscribe"), $cg__n && "__tests__/template.marko_2_n#1:3/subscribe");
		}, $scope1_id, 0) });
		_patch_child_end();
		_scope($scope1_id, {
			_: $wi__input_x__OR__input_show && _scope_with_id($scope0_id),
			"ClosureScopes:n/8": $wi__n && (_unfilled_if($scope1_reason, 0) || _unfilled_if($scope0_reason, 3)) && $Box_content__n__closures,
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "1:2");
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 4) << 1);
			const $childScope2 = _peek_scope_id($scope3_id, "#childScope/0", 1, 0, $scope0_id);
			Box.content({ n: input.n });
			_patch_child_end($childScope2, $scope0_id);
			_client_guard($scope0_reason, 4) && _patch_render($scope3_id, "__tests__/template.marko_3_input_n#0:5/setup");
			_scope($scope3_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope2)
			}, "__tests__/template.marko", "8:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["__tests__/template.marko_3*shell"], $scope0_reason, 3);
	$fg__input_n && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_3_input_n#0:5/setup", "input_n");
	_scope($scope0_id, {
		input_x: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.x,
		input_n: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.n,
		"ClosureScopes:input_x/6": _write_if($scope0_reason, 2) && $input_x__closures
	}, "__tests__/template.marko", 0, {
		input_x: ["input.x"],
		input_n: ["input.n"]
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_x#3/subscribers", "input_x"), $fg__input_n && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_n", input.n, !_server_guard($scope0_reason, 4)));
}, 1);
