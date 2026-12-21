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
function* yields(content) {
	yield content;
}
const $setup$1 = [[]];
_shells({
	"__tests__/tags/panel.marko/content#0": "__tests__/tags/panel.marko/content#0",
	"__tests__/tags/panel.marko": "__tests__/tags/panel.marko;b%;<!><!><!>"
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_count = _client_guard($scope0_reason, 1), $wg__input_count = _write_guard($scope0_reason, 1), $ui__input_keep = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_count__closures = new Set();
	const Body = { content: _content_resume("__tests__/tags/panel.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.count, $wg__input_count, $scope0_reason, 1)}</b>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko/subscribe/input_count#1", $cg__input_count);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_count__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "6:2"), $cg__input_count && "__tests__/tags/panel.marko/subscribe/input_count#1", $wg__input_count);
		$wg__input_count || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_count", input.count) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko/subscribers/input_count#3", "input_count"), { input_count: input.count })]) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.keep ? keep_default : plain_default, { items: yields(Body) }, 1, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	$ui__input_keep && _patch_write($scope0_id, "PatchWrite:Body", Body, 1);
	_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/tags/panel.marko/setup/input_keep+Body#2");
	_scope($scope0_id, {
		input_count: _write_if($scope0_reason, 2) && ($ui__input_keep || _unfilled_if($scope0_reason, 1)) && input.count,
		Body: $ui__input_keep && Body,
		"ClosureScopes:input_count/7": _write_if($scope0_reason, 1) && $input_count__closures
	}, "__tests__/tags/panel.marko", 0, {
		input_count: ["input.count"],
		Body: "6:9"
	}) || _filled_guard($scope0_reason, 1) && $ui__input_keep && _patch_write($scope0_id, "PatchMarkedWrite:input_count", input.count, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko/subscribers/input_count#3", "input_count");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>more</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button>more</button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 1;
	_html(`<button>more</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(14 | _updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	panel_default({
		keep: input.keep,
		count
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		count,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
