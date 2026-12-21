// tags/gives.marko
_shells({ c: "c," });
var gives_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	return input.content;
});

// tags/card.marko
const $template = "<button>open</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["b0"]];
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
_shells({
	a1: "a1",
	a: "a;b1b%;<!><!><!><!>",
	a4: [[
		["a5"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $wi__input_on = _write_if($scope0_reason, 1), $ui__input_on = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const $inputonGivesdiv_scope = _peek_scope_id();
	let Piece = _dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.on ? gives_default : "div", {}, 2, _content_resume("a1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 2)}</b>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a2", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_note && "a2", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xg", input.note) && _patch_subscribers($scope0_id, "a3", "g"), { g: input.note })]), 0, 1, $scope0_reason, 1, 0, void 0, 0, "a0");
	_var($scope0_id, "b", $inputonGivesdiv_scope, "a0");
	_if(() => {
		if (input.on) {
			const $scope2_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope2_id, "a", 1);
			card_default({ content: Piece });
			_patch_child_end();
			_scope($scope2_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a4"], $scope0_reason, 1);
	_scope($scope0_id, {
		g: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && input.note,
		h: $wi__input_on && Piece,
		i: _write_if($scope0_reason, 2) && $input_note__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_on && _patch_write($scope0_id, "xg", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a3", "g");
}, 1);
