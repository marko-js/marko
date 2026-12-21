// tags/card.marko
_shells({ b: "b !b0; b%;<button>toggle</button><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_head = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button${_attr("title", input.title, $scope0_id, "a", $scope0_reason, 0)}>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "b0");
	$fg__input_head && _patch_render($scope0_id, "b2", "f");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, {
		f: input.head,
		g: open
	}) || $fg__input_head && _patch_write($scope0_id, "xf", input.head, !_server_guard($scope0_reason, 1));
});

// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({ c: "c;b%;<!><!><!>" });
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_as__OR__rest = _unfilled_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 1), $fg__rest = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const { as, ...rest } = input;
	_dynamic_tag($scope0_id, "a", as, rest, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "c0", (($fg__input_as ? " d" : "") + ($fg__rest ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_as__OR__rest && as,
		e: _write_if($scope0_reason, 1) && $ui__input_as__OR__rest && rest
	}) || ($fg__input_as && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", as, !_server_guard($scope0_reason, 1)), $fg__rest && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", rest, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a0: "a0",
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 1), $wg__input_note = _write_guard($scope0_reason, 1), $uf__input_plain = _updates_from($scope0_reason, 2), $ui__input_plain = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const Head = { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 1)}</b>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_note && "a1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.note) && _patch_subscribers($scope0_id, "a2", "d"), { d: input.note })]) };
	_set_scope_reason($uf__input_plain << 1 | $uf__input_plain << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		as: input.plain ? "div" : card_default,
		title: "t",
		head: Head
	});
	_patch_child_end();
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && ($ui__input_plain || _unfilled_if($scope0_reason, 1)) && input.note,
		g: _write_if($scope0_reason, 1) && $input_note__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 1) && $ui__input_plain && _patch_write($scope0_id, "xd", input.note, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a2", "d");
}, 1);
