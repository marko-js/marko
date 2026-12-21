// tags/card.marko
const $template$3 = "<button>toggle</button><!><!>";
const $walks$3 = " b%c";
const $setup$3 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0; b%;<button>toggle</button><!><!>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/card.marko/setup/input_content#2");
			_scope($scope1_id, {}, "__tests__/tags/card.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/card.marko/effect#0");
	$fg__input_content && _patch_render($scope0_id, "__tests__/tags/card.marko/setup/input_content#2", "input_content");
	_patch_let($scope0_id, "__tests__/tags/card.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_content: input.content,
		open
	}, "__tests__/tags/card.marko", 0, {
		input_content: ["input.content"],
		open: "1:6"
	}) || $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// tags/frame.marko
const $template$2 = "<section><!></section>";
const $walks$2 = "D%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/frame.marko": "__tests__/tags/frame.marko;D%;<section><!></section>" });
var frame_default = _template("__tests__/tags/frame.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_inner__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_inner = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "#text/0", input.inner, { content: input.content }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	_html("</section>");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/frame.marko/setup/input_inner+input_content#0", (($fg__input_inner ? " input_inner" : "") + ($fg__input_content ? " input_content" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_inner: _write_if($scope0_reason, 2) && $ui__input_inner__OR__input_content && input.inner,
		input_content: _write_if($scope0_reason, 1) && $ui__input_inner__OR__input_content && input.content
	}, "__tests__/tags/frame.marko", 0, {
		input_inner: ["input.inner"],
		input_content: ["input.content"]
	}) || ($fg__input_inner && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_inner", input.inner, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2)));
});

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/wrap.marko/content#0": "__tests__/tags/wrap.marko/content#0;D%c%;<b><!>: <!></b>",
	"__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%;<!><!><!>"
});
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 4), $wg__input_label = _write_guard($scope0_reason, 4), $wg__input_note = _write_guard($scope0_reason, 5), $cg__input_note = _client_guard($scope0_reason, 5), $ui__input_as__OR__input_inner = _unfilled_if($scope0_reason, 0), $wi__input_as__OR__input_inner = _write_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 2), $fg__input_inner = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_label__closures = new Set();
	const $input_note__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", input.as, { inner: input.inner }, 1, _content_resume("__tests__/tags/wrap.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 4)}: ${_text_mark($scope1_id, "#text/1", input.note, $wg__input_note * 2, $scope0_reason, 5)}</b>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "__tests__/tags/wrap.marko/subscribe/input_label#1", $cg__input_label);
		_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope1_id, "__tests__/tags/wrap.marko/subscribe/input_note#2", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_note__closures, _subscribe(_unfilled_if($scope0_reason, 4) && $input_label__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "1:4"), $cg__input_label && "__tests__/tags/wrap.marko/subscribe/input_label#1", $wg__input_label || $wg__input_note), $cg__input_note && "__tests__/tags/wrap.marko/subscribe/input_note#2", $wg__input_label || $wg__input_note);
		$wg__input_label || $wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_label#4", "input_label"), _filled_guard($scope0_reason, 5) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_note#5", "input_note")), {
		input_note: input.note,
		input_label: input.label
	})]), 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 2);
	(!_client_guard($scope0_reason, 2) || !_client_guard($scope0_reason, 3)) && _patch_render($scope0_id, "__tests__/tags/wrap.marko/setup/input_as+input_inner#3", (($fg__input_as ? " input_as" : "") + ($fg__input_inner ? " input_inner" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_as: _write_if($scope0_reason, 3) && $ui__input_as__OR__input_inner && input.as,
		input_inner: _write_if($scope0_reason, 2) && $ui__input_as__OR__input_inner && input.inner,
		input_label: $wi__input_as__OR__input_inner && ($ui__input_as__OR__input_inner || _unfilled_if($scope0_reason, 4)) && input.label,
		input_note: $wi__input_as__OR__input_inner && ($ui__input_as__OR__input_inner || _unfilled_if($scope0_reason, 5)) && input.note,
		"ClosureScopes:input_label/8": _write_if($scope0_reason, 4) && $input_label__closures,
		"ClosureScopes:input_note/9": _write_if($scope0_reason, 5) && $input_note__closures
	}, "__tests__/tags/wrap.marko", 0, {
		input_as: ["input.as"],
		input_inner: ["input.inner"],
		input_label: ["input.label"],
		input_note: ["input.note"]
	}) || ($fg__input_as && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_as", input.as, !_server_guard($scope0_reason, 2)), $fg__input_inner && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_inner", input.inner, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && $ui__input_as__OR__input_inner && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_label#4", "input_label"), _filled_guard($scope0_reason, 5) && $ui__input_as__OR__input_inner && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 5)) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_note#5", "input_note"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_note = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_note << 3 | $uf__input_note << 11);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrap_default({
		as: frame_default,
		inner: card_default,
		label: "Note",
		note: input.note
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
