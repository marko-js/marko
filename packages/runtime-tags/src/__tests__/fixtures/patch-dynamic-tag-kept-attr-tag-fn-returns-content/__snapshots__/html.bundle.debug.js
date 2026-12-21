// tags/keep.marko
const $template$2 = "<!><!><!><!>";
const $walks$2 = "b%b%c";
const $setup$2 = [[]];
_shells({
	"__tests__/tags/keep.marko": "__tests__/tags/keep.marko !;b%b%;<!><!><!><!>",
	"__tests__/tags/keep.marko/shell#2": "__tests__/tags/keep.marko/shell#2 !__tests__/tags/keep.marko/effect#0; D%;<button><!></button>"
});
var keep_default = _template("__tests__/tags/keep.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let shown = null;
	_for_of(input.row, (row) => {
		const $scope1_id = _scope_id();
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "PatchMarkedWrite:row_onShow", row?.onShow, !_server_guard($scope0_reason, 0));
		_html("<button>");
		_dynamic_tag($scope1_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : row, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
		_html(`</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/tags/keep.marko/effect#0");
		_scope($scope1_id, {
			row_onShow: row?.onShow,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/keep.marko", "2:2", { row_onShow: ["row.onShow", "2:6"] });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/keep.marko/shell#2", $scope0_reason, 0);
	_if(() => {
		if (shown) {
			const $scope2_id = _scope_id();
			_dynamic_tag($scope2_id, "#text/0", shown.body, {}, 8);
			_scope($scope2_id, {}, "__tests__/tags/keep.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_patch_let($scope0_id, "__tests__/tags/keep.marko/fill/shown#1", shown);
	_scope($scope0_id, { shown }, "__tests__/tags/keep.marko", 0, { shown: "1:6" });
});

// tags/menu.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/menu.marko/content#3": "__tests__/tags/menu.marko/content#3",
	"__tests__/tags/menu.marko/content#1": "__tests__/tags/menu.marko/content#1",
	"__tests__/tags/menu.marko": "__tests__/tags/menu.marko;b%;<!><!><!>"
});
var menu_default = _template("__tests__/tags/menu.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 1), $wg__input_note = _write_guard($scope0_reason, 1), $ui__input_as = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	const Body = { content: _content_resume("__tests__/tags/menu.marko/content#1", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 1)}</b>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/menu.marko/subscribe/input_note#2", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/menu.marko", "1:2"), $cg__input_note && "__tests__/tags/menu.marko/subscribe/input_note#2", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/tags/menu.marko/subscribers/input_note#5", "input_note"), { input_note: input.note })]) };
	let $row;
	forOf([Body], (body) => $row = attrTags($row, {
		onShow: _resume_locals(function() {
			return body;
		}, "__tests__/tags/menu.marko/fn/$onShow#0", { "body/8": body }),
		content: _content_resume("__tests__/tags/menu.marko/content#3", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html("row");
		}, $scope0_id)
	}));
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.as, { row: $row }, 1, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	$ui__input_as && _patch_write($scope0_id, "PatchWrite:Body", Body, 1);
	_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/tags/menu.marko/setup/input_as+Body#4");
	_scope($scope0_id, {
		input_note: _write_if($scope0_reason, 2) && ($ui__input_as || _unfilled_if($scope0_reason, 1)) && input.note,
		Body: $ui__input_as && Body,
		"ClosureScopes:input_note/7": _write_if($scope0_reason, 1) && $input_note__closures
	}, "__tests__/tags/menu.marko", 0, {
		input_note: ["input.note"],
		Body: "1:9"
	}) || _filled_guard($scope0_reason, 1) && $ui__input_as && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/tags/menu.marko/subscribers/input_note#5", "input_note");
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
	_set_scope_reason($uf__input_note << 1 | $uf__input_note << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	menu_default({
		as: keep_default,
		note: input.note
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
