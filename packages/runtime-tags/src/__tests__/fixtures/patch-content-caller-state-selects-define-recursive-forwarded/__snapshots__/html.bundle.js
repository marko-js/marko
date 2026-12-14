// tags/text-area.marko
const $Tree_content__walks = "b%b%c";
const $Tree_content__template = "<!><!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<div>${_w0}</div>`)($Tree_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($Tree_content__walks);
const $setup$1 = [["a>"]];
_shells({
	b: `b a>;${((_w0) => `D/${_w0}&l`)($Tree_content__walks)};${((_w0) => `<div>${_w0}</div>`)($Tree_content__template)}`,
	b2: `b2 >>a>;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content__template)}`,
	b1: "b1;b%;<!><!><!>"
});
var text_area_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_open = _updates_from($scope0_reason, 1), $cg__input_open = _client_guard($scope0_reason, 1), $wi__input_open = _write_if($scope0_reason, 1), $uf__input_error = _updates_from($scope0_reason, 2), $uf__input_actions = _updates_from($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_open__closures = /* @__PURE__ */ new Set();
	const Tree = { content: _content("b5", ({ depth, show, actions }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $uf__actions = _updates_from($scope1_reason, 5), $cg__actions = _client_guard($scope1_reason, 5), $ui__depth__OR__show = _unfilled_if($scope1_reason, 0), $fg__actions = _filled_guard($scope1_reason, 5), $wi__depth__OR__show = _write_if($scope1_reason, 0);
		_if(() => {
			if (show) {
				const $scope3_id = _scope_id();
				_dynamic_tag($scope3_id, "a", actions, {}, 2, 0, 0, _write_guard($scope1_reason, 5), $scope1_reason, 5);
				$cg__actions && _patch_render($scope3_id, "b0");
				_write_if($scope1_reason, 2) && _scope($scope3_id, { _: _write_if($scope1_reason, 5) && _scope_with_id($scope1_id) });
				return 0;
			}
		}, $scope1_id, "a", 1, _write_guard($scope1_reason, 4), 1, 0, 0, ["b1"], $scope1_reason, 4);
		_if(() => {
			if (depth) {
				const $scope2_id = _scope_id();
				_set_scope_reason($uf__input_open << 1 | _updates_from($scope1_reason, 1) << 3 | ($uf__input_open | $uf__actions) << 5 | $uf__input_open << 9 | $uf__actions << 11);
				const $childScope = _peek_scope_id($scope2_id, "a", 1, 0, $scope0_id);
				Tree.content({
					depth: depth - 1,
					show: input.open,
					actions
				});
				_patch_child_end($childScope, $scope0_id);
				$cg__input_open && _patch_render($scope2_id, "b3");
				$cg__actions && _patch_render($scope2_id, "b4");
				_subscribe(_unfilled_if($scope0_reason, 1) && $input_open__closures, _scope($scope2_id, {
					_: ($wi__input_open || _write_if($scope1_reason, 1)) && _scope_with_id($scope1_id),
					a: _existing_scope($childScope)
				}), $cg__input_open && "b3", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "b", 1, 0, 1, 0, 0, ["b2"], $scope1_reason, 3);
		$fg__actions && _client_guard($scope1_reason, 4) && _patch_render($scope1_id, "b0", "g");
		($wi__input_open || $wi__depth__OR__show) && _scope($scope1_id, {
			g: $wi__depth__OR__show && ($ui__depth__OR__show || _unfilled_if($scope1_reason, 5)) && actions,
			_: $wi__input_open && _scope_with_id($scope0_id)
		}) || $fg__actions && $ui__depth__OR__show && _patch_write($scope1_id, "xg", actions, !_server_guard($scope1_reason, 5));
	}, $scope0_id) };
	_html("<div>");
	_set_scope_reason($uf__input_error << 1 | $uf__input_actions << 3 | _updates_from($scope0_reason, 0) << 5 | $uf__input_error << 9 | $uf__input_actions << 11);
	const $childScope2 = _peek_scope_id($scope0_id, "a", 2);
	Tree.content({
		depth: 1,
		show: input.error,
		actions: input.actions
	});
	_patch_child_end();
	_html("</div>");
	_scope($scope0_id, {
		g: $wi__input_open && $input_open__closures,
		a: _existing_scope($childScope2)
	});
});

// template.marko
const $setup = [
	[],
	["a2"],
	["a>", $setup$1]
];
_shells({
	a1: "a1",
	a: [$setup, `;${((_w0) => `/${_w0}& b`)($walks)};${((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 1), $wg__input_title = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	let error = void 0;
	_set_scope_reason(34 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	text_area_default({
		error,
		open: input.open,
		actions: attrTag({ content: _content_resume("a1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<button>send ${_text_mark($scope1_id, "a", input.title, $wg__input_title * 2, $scope0_reason, 1)}</button>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a0", $cg__input_title);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_title && "a0", $wg__input_title);
			$wg__input_title || _resume_branch($scope1_id);
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a4", error);
	_scope($scope0_id, {
		f: input.title,
		g: error,
		h: _write_if($scope0_reason, 1) && $input_title__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.title, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a3", "f");
}, 1);
