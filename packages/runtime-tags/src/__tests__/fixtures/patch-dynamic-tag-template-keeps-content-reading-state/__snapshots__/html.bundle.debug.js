// tags/keep.marko
const $template$2 = "<button>toggle</button><!><!>";
const $walks$2 = " b%c";
const $setup$2 = [[], ["__tests__/tags/keep.marko/effect#0"]];
_shells({ "__tests__/tags/keep.marko": "__tests__/tags/keep.marko !__tests__/tags/keep.marko/effect#0; b%;<button>toggle</button><!><!>" });
var keep_default = _template("__tests__/tags/keep.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/keep.marko/setup/input_content#2");
			_scope($scope1_id, {}, "__tests__/tags/keep.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/keep.marko/effect#0");
	$fg__input_content && _patch_render($scope0_id, "__tests__/tags/keep.marko/setup/input_content#2", "input_content");
	_patch_let($scope0_id, "__tests__/tags/keep.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_content: input.content,
		open
	}, "__tests__/tags/keep.marko", 0, {
		input_content: ["input.content"],
		open: "1:6"
	}) || $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// tags/card.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/card.marko/content#0": "__tests__/tags/card.marko/content#0",
	"__tests__/tags/card.marko": "__tests__/tags/card.marko;b%;<!><!><!>"
});
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $wg__input_count = _write_guard($scope0_reason, 3), $cg__input_count = _client_guard($scope0_reason, 3), $ui__input_on = _unfilled_if($scope0_reason, 1), $wi__input_on = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	const $input_count__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.on ? keep_default : "div", {}, 2, _content_resume("__tests__/tags/card.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 2)} ${_text_mark($scope1_id, "#text/1", input.count, $wg__input_count * 2, $scope0_reason, 3)}</b>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/tags/card.marko/subscribe/input_note#1", $cg__input_note);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/tags/card.marko/subscribe/input_count#2", $cg__input_count);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_count__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/card.marko", "2:4"), $cg__input_note && "__tests__/tags/card.marko/subscribe/input_note#1", $wg__input_note || $wg__input_count), $cg__input_count && "__tests__/tags/card.marko/subscribe/input_count#2", $wg__input_note || $wg__input_count);
		$wg__input_note || $wg__input_count || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/tags/card.marko/subscribers/input_note#3", "input_note"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_count", input.count) && _patch_subscribers($scope0_id, "__tests__/tags/card.marko/subscribers/input_count#4", "input_count")), {
		input_count: input.count,
		input_note: input.note
	})]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		input_note: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && input.note,
		input_count: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.count,
		"ClosureScopes:input_note/6": _write_if($scope0_reason, 2) && $input_note__closures,
		"ClosureScopes:input_count/7": _write_if($scope0_reason, 3) && $input_count__closures
	}, "__tests__/tags/card.marko", 0, {
		input_note: ["input.note"],
		input_count: ["input.count"]
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/tags/card.marko/subscribers/input_note#3", "input_note"), _filled_guard($scope0_reason, 3) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_count", input.count, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/tags/card.marko/subscribers/input_count#4", "input_count"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D l/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` D l/${_w0}&b`)("b%c")};${((_w0) => `<button> </button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(134 | (_updates_from($scope0_reason, 0) << 3 | _updates_from($scope0_reason, 1) << 5));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/2", 0);
	card_default({
		on: input.on,
		note: input.note,
		count
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		count,
		"#childScope/2": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
