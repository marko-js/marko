// tags/card.marko
const $template$4 = "<button>toggle</button><!><!>";
const $walks$4 = " b%c";
const $setup$4 = [[], ["__tests__/tags/card.marko/effect#0"]];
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
const $template$3 = "<!><!><!>";
const $walks$3 = "b%c";
const $setup$3 = [[]];
_shells({
	"__tests__/tags/frame.marko/content#0": "__tests__/tags/frame.marko/content#0;b%;<!><!><!>",
	"__tests__/tags/frame.marko": "__tests__/tags/frame.marko;b%;<!><!><!>"
});
var frame_default = _template("__tests__/tags/frame.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 2), $wg__input_content = _write_guard($scope0_reason, 2), $wi__input_inner__OR__input_content = _write_if($scope0_reason, 0), $ui__input_inner = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_content__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", input.inner, {}, 10, _content_resume("__tests__/tags/frame.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_dynamic_tag($scope1_id, "#text/0", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/tags/frame.marko/subscribe/input_content#1", $cg__input_content);
		$wi__input_inner__OR__input_content && _subscribe(_unfilled_if($scope0_reason, 2) && $input_content__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/frame.marko", "1:4"), $cg__input_content && "__tests__/tags/frame.marko/subscribe/input_content#1", $wg__input_content);
		$wg__input_content || $wi__input_inner__OR__input_content && _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content) && _patch_subscribers($scope0_id, "__tests__/tags/frame.marko/subscribers/input_content#2", "input_content"), { input_content: input.content })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		input_content: _write_if($scope0_reason, 1) && ($ui__input_inner || _unfilled_if($scope0_reason, 2)) && input.content,
		"ClosureScopes:input_content/5": _write_if($scope0_reason, 2) && $input_content__closures
	}, "__tests__/tags/frame.marko", 0, { input_content: ["input.content"] }) || _filled_guard($scope0_reason, 2) && $ui__input_inner && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/tags/frame.marko/subscribers/input_content#2", "input_content");
});

// tags/plain.marko
const $template$2 = "<div><!></div>";
const $walks$2 = "D%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/plain.marko": "__tests__/tags/plain.marko;D%;<div><!></div>" });
var plain_default = _template("__tests__/tags/plain.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/plain.marko", 0);
});

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/wrap.marko/content#0": "__tests__/tags/wrap.marko/content#0;D ;<b> </b>",
	"__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%;<!><!><!>"
});
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $ui__input_as__OR__input_inner = _unfilled_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 3), $fg__input_inner = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	const Note = { content: _content_resume("__tests__/tags/wrap.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 2)}</b>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/tags/wrap.marko/subscribe/input_note#1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "1:2"), $cg__input_note && "__tests__/tags/wrap.marko/subscribe/input_note#1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_note#3", "input_note"), { input_note: input.note })]) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.as, {
		inner: input.inner,
		content: Note
	}, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 3);
	$ui__input_as__OR__input_inner && _patch_write($scope0_id, "PatchWrite:Note", Note, 1);
	_patch_render($scope0_id, "__tests__/tags/wrap.marko/setup/input_as+input_inner+Note#2", (($fg__input_as ? " input_as" : "") + ($fg__input_inner ? " input_inner" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_note: _write_if($scope0_reason, 0) && ($ui__input_as__OR__input_inner || _unfilled_if($scope0_reason, 2)) && input.note,
		input_as: _write_if($scope0_reason, 4) && $ui__input_as__OR__input_inner && input.as,
		input_inner: _write_if($scope0_reason, 3) && $ui__input_as__OR__input_inner && input.inner,
		Note: $ui__input_as__OR__input_inner && Note,
		"ClosureScopes:input_note/8": _write_if($scope0_reason, 2) && $input_note__closures
	}, "__tests__/tags/wrap.marko", 0, {
		input_note: ["input.note"],
		input_as: ["input.as"],
		input_inner: ["input.inner"],
		Note: "1:9"
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_as__OR__input_inner && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_note#3", "input_note"), $fg__input_as && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_as", input.as, !_server_guard($scope0_reason, 3)), $fg__input_inner && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_inner", input.inner, !_server_guard($scope0_reason, 4)));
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
	const $scope0_reason = _scope_reason(), $uf__input_framed = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_framed << 1 | _updates_from($scope0_reason, 0) << 3 | _updates_from($scope0_reason, 2) << 5 | $uf__input_framed << 7);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrap_default({
		as: input.framed ? frame_default : plain_default,
		inner: card_default,
		note: input.note
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
