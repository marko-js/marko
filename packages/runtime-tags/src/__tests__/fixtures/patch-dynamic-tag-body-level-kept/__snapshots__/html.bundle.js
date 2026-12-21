// tags/card.marko
_shells({ b: "b !b0; b%;<button class=toggle>toggle</button><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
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

// tags/counter.marko
const $template = "<button class=inc> </button>";
const $walks = " D l";
const $setup$1 = [[], ["c0"]];
_shells({ c: "c !c0; D ;<button class=inc> </button>" });
_stateful_return("c");
var counter_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let c = 1;
	_html(`<button class=inc>${_text_mark($scope0_id, "b", c)}</button>${_el_mark($scope0_id, "a")}`);
	const $return = c;
	_script($scope0_id, "c0");
	_patch_let($scope0_id, "c1", c);
	_scope($scope0_id, { c });
	return $return;
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a1: "a1 a3",
	a: [$setup, `;${((_w0) => `D0${_w0}&%l`)($walks)};${((_w0) => `<main>${_w0}<!></main>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 1), $wi__input_on = _write_if($scope0_reason, 0), $ui__input_on = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const $v__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	const $childScope = _peek_scope_id($scope0_id, "a", 0, 1);
	let v = counter_default({});
	_var($scope0_id, "b", $childScope, "a0");
	_patch_child_end();
	_dynamic_tag($scope0_id, "c", _client_renders($scope0_reason, 0) ? 0 : input.on ? card_default : "div", {}, 10, _content_resume("a1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<em>${_text_mark($scope1_id, "a", input.note, _write_guard($scope0_reason, 1), $scope0_reason, 1)} ${_text_mark($scope1_id, "b", v, 2)}</em>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a2", $cg__input_note);
		_subscribe($v__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_note__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_note && "a2"), "a3");
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xg", input.note) && _patch_subscribers($scope0_id, "a4", "g"), {
		h: v,
		g: input.note
	})]), 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</main>");
	_scope($scope0_id, {
		g: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 1)) && input.note,
		h: $wi__input_on && v,
		a: _existing_scope($childScope),
		i: _write_if($scope0_reason, 1) && $input_note__closures,
		j: $v__closures
	}) || _filled_guard($scope0_reason, 1) && $ui__input_on && _patch_write($scope0_id, "xg", input.note, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a4", "g");
}, 1);
