// tags/frame.marko
function fail(piece) {
	throw { piece };
}
_shells({ c: "c;b%;<!><!><!>" });
var frame_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : fail(input.content), {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_scope($scope0_id, {});
});

// tags/plain.marko
_shells({ d: "d,<p>none</p>" });
var plain_default = _template("d", (input) => {
	_scope_reason();
	_scope_id();
	_html("<p>none</p>");
});

// tags/card.marko
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0; b%;<button>open</button><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>open</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "b0");
	$fg__input_content && _patch_render($scope0_id, "b2", "e");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, {
		e: input.content,
		f: open
	}) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [[[
	"Ta",
	"a5",
	"a3"
]]];
_shells({
	a3: [[
		[],
		[],
		["a>", $setup$1]
	]],
	a5: "a5;b%;<!><!><!>",
	a0: "a0",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 1), $wg__input_note = _write_guard($scope0_reason, 1), $cg__input_on = _client_guard($scope0_reason, 2), $wg__input_on = _write_guard($scope0_reason, 2), $ui__input_on = _unfilled_if($scope0_reason, 2), $wi__input_on = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const $input_on__closures = /* @__PURE__ */ new Set();
	const Label = { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 1)}</b>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_note && "a1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.note) && _patch_subscribers($scope0_id, "a4", "d"), { d: input.note })]) };
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_dynamic_tag($scope2_id, "a", _client_renders($scope0_reason, 2) ? 0 : input.on ? frame_default : plain_default, { content: Label }, 9, 0, 0, $wg__input_on, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && $cg__input_on && _patch_subscribe($scope2_id, "a2");
		$cg__input_on && _patch_render($scope2_id, "a6");
		$wi__input_on && _subscribe(_unfilled_if($scope0_reason, 2) && $input_on__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), $cg__input_on && "a2", $wg__input_on);
	}, void 0, (err) => {
		_scope_reason();
		const $scope3_id = _scope_id();
		const $childScope = _peek_scope_id($scope3_id, "a", 0);
		card_default({ content: err.piece });
		_patch_child_end();
		_scope($scope3_id, { a: _existing_scope($childScope) });
	}, 0, "a3", "a5");
	$ui__input_on && _patch_write($scope0_id, "wf", Label, 1);
	_scope($scope0_id, {
		d: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 1)) && input.note,
		f: $ui__input_on && Label,
		g: _write_if($scope0_reason, 1) && $input_note__closures,
		h: $wi__input_on && $ui__input_on && $input_on__closures
	}) || _filled_guard($scope0_reason, 1) && $ui__input_on && _patch_write($scope0_id, "xd", input.note, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a4", "d");
}, 1);
