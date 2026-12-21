// tags/reveal.marko
const $template$2 = "<button>show</button><!><!>";
const $walks$2 = " b%c";
const $setup$2 = [[], ["__tests__/tags/reveal.marko/effect#0"]];
_shells({ "__tests__/tags/reveal.marko": "__tests__/tags/reveal.marko !__tests__/tags/reveal.marko/effect#0; b%;<button>show</button><!><!>" });
var reveal_default = _template("__tests__/tags/reveal.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let show = false;
	_html(`<button>show</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/reveal.marko/setup/input_content#2");
			_scope($scope1_id, {}, "__tests__/tags/reveal.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/reveal.marko/effect#0");
	$fg__input_content && _patch_render($scope0_id, "__tests__/tags/reveal.marko/setup/input_content#2", "input_content");
	_patch_let($scope0_id, "__tests__/tags/reveal.marko/fill/show#1", show);
	_scope($scope0_id, {
		input_content: input.content,
		show
	}, "__tests__/tags/reveal.marko", 0, {
		input_content: ["input.content"],
		show: "1:6"
	}) || $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// tags/card.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<section>${_w0}</section>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($walks$2);
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/card.marko": [$setup$1, `;${((_w0) => `D/${_w0}&l`)($walks$2)};${((_w0) => `<section>${_w0}</section>`)($template$2)}`] });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	reveal_default({ content: input.content });
	_patch_child_end();
	_html("</section>");
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/card.marko", 0);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_rows = _client_guard($scope0_reason, 1), $wg__input_rows = _write_guard($scope0_reason, 1), $wi__input_wrap = _write_if($scope0_reason, 2), $wi__input_rows__OR__input_wrap = _write_if($scope0_reason, 0), $wi__input_rows = _write_if($scope0_reason, 1), $ui__input_rows = _unfilled_if($scope0_reason, 1), $fg__input_wrap = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id(), $ui__input_wrap = _unfilled_if($scope0_reason, 2);
		const $for_content__row_label__closures = new Set();
		_filled_guard($scope0_reason, 1) && $ui__input_wrap && _patch_write($scope1_id, "PatchMarkedWrite:row_label", row?.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope1_id, "__tests__/template.marko/subscribers/row_label#4", "row_label");
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.wrap ? card_default : "div", {}, 2, _content_resume("__tests__/template.marko/content#0", () => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason();
			_html(`<b>${_text_mark($scope2_id, "#text/0", row.label, $wg__input_rows, $scope0_reason, 1)}</b>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/row_label#1", $cg__input_rows);
			_subscribe(_unfilled_if($scope0_reason, 1) && $for_content__row_label__closures, _scope($scope2_id, { _: $wi__input_rows__OR__input_wrap && _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:6"), $cg__input_rows && "__tests__/template.marko/subscribe/row_label#1", $wg__input_rows);
			$wg__input_rows || _resume_branch($scope2_id);
		}, $scope1_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope1_id, "PatchMarkedWrite:row_label", row?.label) && _patch_subscribers($scope1_id, "__tests__/template.marko/subscribers/row_label#4", "row_label"), { row_label: row?.label })]), 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
		_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_wrap#3");
		$wi__input_rows__OR__input_wrap && _scope($scope1_id, {
			row_label: $wi__input_wrap && ($ui__input_wrap || _unfilled_if($scope0_reason, 1)) && row?.label,
			_: $wi__input_wrap && _scope_with_id($scope0_id),
			"ClosureScopes:row_label/6": $wi__input_rows && $for_content__row_label__closures
		}, "__tests__/template.marko", "2:2", { row_label: ["row.label", "2:6"] });
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#2", $scope0_reason, 1);
	$fg__input_wrap && $cg__input_rows && _patch_render($scope0_id, "__tests__/template.marko/setup/input_wrap#3", "input_wrap");
	_scope($scope0_id, { input_wrap: $wi__input_rows && ($ui__input_rows || _unfilled_if($scope0_reason, 2)) && input.wrap }, "__tests__/template.marko", 0, { input_wrap: ["input.wrap"] }) || $fg__input_wrap && $ui__input_rows && _patch_write($scope0_id, "PatchMarkedWrite:input_wrap", input.wrap, !_server_guard($scope0_reason, 2));
}, 1);
