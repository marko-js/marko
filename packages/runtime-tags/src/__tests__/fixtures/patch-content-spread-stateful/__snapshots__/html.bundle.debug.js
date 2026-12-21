// tags/card.marko
const $template$1 = "<!><!><button>+</button>";
const $walks$1 = "b%b b";
const $setup$1 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0;b%b ;<!><!><button>+</button>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = input.open;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_html("<div");
			_attrs_content(input, "#div/0", $scope1_id, "div", 1, 0);
			_html(`</div>${_el_mark($scope1_id, "#div/0")}`);
			_script($scope1_id, "__tests__/tags/card.marko/effect/input#1");
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/card.marko/setup/input#3");
			_scope($scope1_id, {}, "__tests__/tags/card.marko", "2:2", { "EventAttributes:#div/0": ["...input", "3:11"] });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/tags/card.marko/effect#0");
	$fg__input && _patch_render($scope0_id, "__tests__/tags/card.marko/setup/input#3", "input");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/tags/card.marko/fill/open#2", open);
	_scope($scope0_id, {
		input,
		open
	}, "__tests__/tags/card.marko", 0, {
		input: 0,
		open: "1:6"
	}) || $fg__input && _patch_write($scope0_id, "PatchMarkedWrite:input", input, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&`)($walks$1)};${((_w0) => `<!>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_note = _write_guard($scope0_reason, 1), $uf__input_open = _updates_from($scope0_reason, 0), $wi__input_note = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_note__closures = new Set();
	_set_scope_reason($uf__input_open << 1 | $uf__input_open << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	card_default({
		open: input.open,
		content: _content_resume("__tests__/template.marko/content#0", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "#text/0", input.note, $wg__input_note)}</em>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/subscribe/input_note#1");
			_subscribe($wi__input_note && $input_note__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2"), "__tests__/template.marko/subscribe/input_note#1", $wg__input_note);
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, {
		input_note: input.note,
		"ClosureScopes:input_note/5": $wi__input_note && $input_note__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_note: ["input.note"] }) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#2", "input_note");
}, 1);
