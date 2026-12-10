// tags/wrap.marko
const $template = "<!><!><!>";
const $setup = [[]];
_shells({ b: "b;b%;<!><!><!>" });
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_scope($scope0_id, {});
});

// template.marko
const $Box_content__walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $Box_content__template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template);
_shells({
	a4: "a4 !a0;D%c%l D ;<em><!> <!></em><button> </button>",
	a: "a;b%;<!><!><!>",
	a7: [[
		[],
		[],
		[">a>", [[""]]],
		[">a>a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Box_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Box_content__template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_x = _client_guard($scope0_reason, 2), $wi__input_x__OR__input_show = _write_if($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 3), $fg__input_n = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_x__closures = /* @__PURE__ */ new Set();
	const Box = { content: _content("a5", ({ n }) => {
		const $scope1_id = _scope_id();
		const $Box_content__n__closures = /* @__PURE__ */ new Set();
		const $scope1_reason = _scope_reason(), $cg__n = _client_guard($scope1_reason, 0), $wi__n = _write_if($scope1_reason, 0);
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		wrap_default({ content: _content("a4", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			let count = 0;
			_html(`<em>${_text_mark($scope2_id, "a", input.x, _write_guard($scope0_reason, 2), $scope0_reason, 2)} ${_text_mark($scope2_id, "b", n, _write_guard($scope1_reason, 0) * 2, $scope1_reason, 0)}</em><button>${_text_mark($scope2_id, "d", count)}</button>${_el_mark($scope2_id, "c")}`);
			_script($scope2_id, "a0");
			$cg__input_x && _patch_render($scope2_id, "a1");
			$cg__n && _patch_render($scope2_id, "a2");
			_patch_let($scope2_id, "a3", count);
			_subscribe(_unfilled_if($scope1_reason, 0) && $Box_content__n__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_x__closures, _scope($scope2_id, {
				e: count,
				_: ($wi__input_x__OR__input_show || $wi__n) && _scope_with_id($scope1_id)
			}), $cg__input_x && "a1"), $cg__n && "a2");
		}, $scope1_id, 0) });
		_patch_child_end();
		_scope($scope1_id, {
			_: $wi__input_x__OR__input_show && _scope_with_id($scope0_id),
			i: $wi__n && (_unfilled_if($scope1_reason, 0) || _unfilled_if($scope0_reason, 3)) && $Box_content__n__closures,
			a: _existing_scope($childScope)
		});
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 4) << 1);
			const $childScope2 = _peek_scope_id($scope3_id, "a", 1, 0, $scope0_id);
			Box.content({ n: input.n });
			_patch_child_end($childScope2, $scope0_id);
			_client_guard($scope0_reason, 4) && _patch_render($scope3_id, "a6");
			_scope($scope3_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["a7"], $scope0_reason, 3);
	$fg__input_n && $cg__input_show && _patch_render($scope0_id, "a6", "f");
	_scope($scope0_id, {
		d: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.x,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.n,
		g: _write_if($scope0_reason, 2) && $input_x__closures
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "xd", input.x, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "a8", "d"), $fg__input_n && $ui__input_show && _patch_write($scope0_id, "xf", input.n, !_server_guard($scope0_reason, 4)));
}, 1);
