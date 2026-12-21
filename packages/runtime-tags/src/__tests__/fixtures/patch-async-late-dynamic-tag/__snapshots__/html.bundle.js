// tags/frame.marko
const $template = "<section></section>";
const $setup$1 = [[]];
_shells({ b: "b !; ;<section></section>" });
var frame_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html("<section>");
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "b1");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, 1, 1, "</section>");
	$fg__input_content && _patch_render($scope0_id, "b1", "d");
	_patch_let($scope0_id, "b0", open);
	_scope($scope0_id, { d: input.content }) || $fg__input_content && _patch_write($scope0_id, "xd", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({
	a7: "a7;D ;<em> </em>",
	a1: [[[["Pa", "a7"]]]],
	a: [$setup, `;${((_w0) => `D%b/${_w0}& l`)(" b")};${((_w0) => `<main><!>${_w0}<button>interactive</button></main>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_as__OR__input_p = _write_if($scope0_reason, 0), $wg__input_q = _write_guard($scope0_reason, 3), $wi__input_q = _write_if($scope0_reason, 3), $ui__input_as = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_p__closures = /* @__PURE__ */ new Set();
	const $input_q__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_dynamic_tag($scope0_id, "a", input.as, { class: "box" }, 1, _content_resume("a1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_await($scope1_id, "a", input.p, (v) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "a", v, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</em>`);
			_scope($scope3_id, {});
		}, 1, 0, 0, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a2", 1);
		$wi__input_as__OR__input_p && _subscribe(_unfilled_if($scope0_reason, 2) && $input_p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 2) && "a2", 0);
		$wi__input_as__OR__input_p && _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xg", input.p) && _patch_subscribers($scope0_id, "a5", "g"), { g: input.p })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "b", 1);
	frame_default({ content: _content_resume("a3", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "a", input.q, (w) => {
			const $scope4_id = _scope_id();
			_html(`<b>${_text_mark($scope4_id, "a", w, $wg__input_q)}</b>`);
			$wi__input_q && _scope($scope4_id, {});
		}, $wg__input_q, 1, 0, $scope0_reason, 3);
		_client_guard($scope0_reason, 3) && _patch_render($scope2_id, "a4");
		_subscribe($wi__input_q && $input_q__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), "a4", 0);
		$wg__input_q && _resume_branch($scope2_id);
	}, $scope0_id) });
	_patch_child_end();
	_html(`<button>interactive</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 1) && ($ui__input_as || _unfilled_if($scope0_reason, 2)) && input.p,
		h: input.q,
		i: _write_if($scope0_reason, 2) && $input_p__closures,
		j: $wi__input_q && $input_q__closures,
		b: _existing_scope($childScope)
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_as && _patch_write($scope0_id, "xg", input.p, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a5", "g"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xh", input.q, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a6", "h"));
}, 1);
