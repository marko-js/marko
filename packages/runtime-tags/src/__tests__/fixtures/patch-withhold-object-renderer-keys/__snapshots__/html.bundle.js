// tags/card.marko
_shells({ b: "b !b0; b%;<button id=toggle>toggle</button><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button id=toggle>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, { class: "x" }, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "b2");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "b0");
	$fg__input_content && _patch_render($scope0_id, "b2", "e");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, {
		e: input.content,
		f: open
	}) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// tags/holder.marko
const $template = "<section></section>";
const $setup$1 = [[]];
_shells({
	c0: "c0,<em>held</em>",
	c: "c; ;<section></section>"
});
var holder_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_mode = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const frag = { content: _content_resume("c0", () => {
		_scope_id();
		_scope_reason();
		_html("<em>held</em>");
	}, $scope0_id) };
	_html("<section>");
	_attr_content("a", $scope0_id, input.mode ? frag.content : null, 0, 1, $scope0_reason, 0);
	_html(`</section>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}`);
	$ui__input_mode && _patch_write($scope0_id, "wf", frag.content, 1);
	_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "c1");
	_scope($scope0_id, { f: $ui__input_mode && frag.content });
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1]
];
_shells({
	a1: "a1",
	a: [$setup, `;${((_w0) => `/${_w0}&D%l b`)(" b")};${((_w0) => `${_w0}<main><!></main><button class=m>m</button>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 3), $wg__input_note = _write_guard($scope0_reason, 3), $ui__input_on = _unfilled_if($scope0_reason, 2), $fg__input_mode = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	let m = false;
	_set_scope_reason(6);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	holder_default({ mode: input.mode });
	_patch_child_end();
	_html("<main>");
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 2) ? 0 : input.on ? card_default : "div", {}, 10, _content_resume("a1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<em>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 3)}</em>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "a2", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_note && "a2", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xh", input.note) && _patch_subscribers($scope0_id, "a5", "h"), { h: input.note })]), 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	_html(`</main><button class=m>m</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	!_client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a4", $fg__input_mode && "f");
	_patch_let($scope0_id, "a3", m);
	_scope($scope0_id, {
		f: input.mode,
		h: _write_if($scope0_reason, 2) && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.note,
		i: m,
		a: _existing_scope($childScope),
		k: _write_if($scope0_reason, 3) && $input_note__closures
	}) || ($fg__input_mode && _patch_write($scope0_id, "xf", input.mode, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 3) && $ui__input_on && _patch_write($scope0_id, "xh", input.note, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a5", "h"));
}, 1);
