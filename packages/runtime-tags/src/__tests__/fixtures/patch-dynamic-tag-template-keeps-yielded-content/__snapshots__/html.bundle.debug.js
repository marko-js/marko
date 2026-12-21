// tags/keep.marko
const $template$3 = "<button>toggle</button><!><!>";
const $walks$3 = " b%c";
const $setup$3 = [[], ["__tests__/tags/keep.marko/effect#0"]];
_shells({ "__tests__/tags/keep.marko": "__tests__/tags/keep.marko !__tests__/tags/keep.marko/effect#0; b%;<button>toggle</button><!><!>" });
var keep_default = _template("__tests__/tags/keep.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 0), $fg__input_items = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_for_of(input.items, (body) => {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : body, {}, 0, 0, 0, $wg__input_items);
				_write_if($scope0_reason, 0) && _scope($scope2_id, {}, "__tests__/tags/keep.marko", "3:11");
			}, 0, $scope1_id, "#text/0", $wg__input_items, $wg__input_items);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/keep.marko/setup/input_items#2");
			_scope($scope1_id, {}, "__tests__/tags/keep.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/keep.marko/effect#0");
	$fg__input_items && _patch_render($scope0_id, "__tests__/tags/keep.marko/setup/input_items#2", "input_items");
	_patch_let($scope0_id, "__tests__/tags/keep.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_items: input.items,
		open
	}, "__tests__/tags/keep.marko", 0, {
		input_items: ["input.items"],
		open: "1:6"
	}) || $fg__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_items", input.items, !_server_guard($scope0_reason, 0));
});

// tags/plain.marko
const $template$2 = "<p>plain</p>";
const $walks$2 = "b";
const $setup$2 = [[]];
_shells({ "__tests__/tags/plain.marko": "__tests__/tags/plain.marko,<p>plain</p>" });
var plain_default = _template("__tests__/tags/plain.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<p>plain</p>");
});

// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function* yields(...items) {
	yield* items;
}
const $setup$1 = [[]];
_shells({
	"__tests__/tags/panel.marko/shell#7": "__tests__/tags/panel.marko/shell#7; ; ",
	"__tests__/tags/panel.marko/content#2": [[[">#childScope/0>", ["PatchAwaitBody:#text/1", "__tests__/tags/panel.marko/shell#7"]]]],
	"__tests__/tags/panel.marko/content#0": "__tests__/tags/panel.marko/content#0",
	"__tests__/tags/panel.marko": "__tests__/tags/panel.marko;b%;<!><!><!>"
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 3), $wg__input_title = _write_guard($scope0_reason, 3), $ui__input_keep = _unfilled_if($scope0_reason, 5), $wi__input_keep = _write_if($scope0_reason, 5);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_title__closures = new Set();
	const $input_note__closures = new Set();
	const Title = { content: _content_resume("__tests__/tags/panel.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<i>${_text_mark($scope1_id, "#text/0", input.title, $wg__input_title, $scope0_reason, 3)}</i>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko/subscribe/input_title#1", $cg__input_title);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_title__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "6:2"), $cg__input_title && "__tests__/tags/panel.marko/subscribe/input_title#1", $wg__input_title);
		$wg__input_title || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko/subscribers/input_title#5", "input_title"), { input_title: input.title })]) };
	const Body = { content: _content_resume("__tests__/tags/panel.marko/content#2", () => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html("<b>");
		const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0, 0, $scope0_id);
		Title.content({});
		_patch_child_end($childScope, $scope0_id);
		_await($scope2_id, "#text/1", input.note, (note) => {
			const $scope3_id = _scope_id();
			_html(_text_mark($scope3_id, "#text/0", note, _write_guard($scope0_reason, 4), $scope0_reason, 4));
			_scope($scope3_id, {}, "__tests__/tags/panel.marko", "7:26");
		}, 1, 0, 0, $scope0_reason, 4);
		_html("</b>");
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/tags/panel.marko/subscribe/input_note#3", 1);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_note__closures, _scope($scope2_id, {
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/tags/panel.marko", "7:2"), _client_guard($scope0_reason, 4) && "__tests__/tags/panel.marko/subscribe/input_note#3", 0);
		_resume_branch($scope2_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || (_filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko/subscribers/input_title#5", "input_title"), _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko/subscribers/input_note#6", "input_note")), {
		input_note: input.note,
		input_title: input.title
	})]) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 5) ? 0 : input.keep ? keep_default : plain_default, { items: yields(Body, Title) }, 9, 0, 0, _write_guard($scope0_reason, 5), $scope0_reason, 5);
	$ui__input_keep && _patch_write($scope0_id, "PatchWrite:Title", Title, 1);
	$ui__input_keep && _patch_write($scope0_id, "PatchWrite:Body", Body, 1);
	_client_guard($scope0_reason, 5) && _patch_render($scope0_id, "__tests__/tags/panel.marko/setup/input_keep+Title+Body#4");
	_scope($scope0_id, {
		input_title: $wi__input_keep && ($ui__input_keep || _unfilled_if($scope0_reason, 3)) && input.title,
		input_note: $wi__input_keep && ($ui__input_keep || _unfilled_if($scope0_reason, 4)) && input.note,
		Title: $ui__input_keep && Title,
		Body: $ui__input_keep && Body,
		"ClosureScopes:input_title/9": _write_if($scope0_reason, 3) && $input_title__closures,
		"ClosureScopes:input_note/10": _write_if($scope0_reason, 4) && $input_note__closures
	}, "__tests__/tags/panel.marko", 0, {
		input_title: ["input.title"],
		input_note: ["input.note"],
		Title: "6:9",
		Body: "7:9"
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_keep && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko/subscribers/input_title#5", "input_title"), _filled_guard($scope0_reason, 4) && $ui__input_keep && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko/subscribers/input_note#6", "input_note"));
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
	const $scope0_reason = _scope_reason(), $uf__input_keep__OR__input_note = _updates_from($scope0_reason, 0), $uf__input_keep = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_keep << 1 | $uf__input_keep__OR__input_note << 3 | $uf__input_keep__OR__input_note << 5 | _updates_from($scope0_reason, 2) << 9 | $uf__input_keep << 11);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	panel_default({
		keep: input.keep,
		title: "Note",
		note: input.note
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
