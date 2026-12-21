// tags/badge/index.marko
const $template$1 = "<div></div>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/badge/index.marko": "__tests__/tags/badge/index.marko; ;<div></div>",
	"__tests__/tags/badge/index.marko/shell#0": "__tests__/tags/badge/index.marko/shell#0;D ;<i> </i>"
});
var badge_default = _template("__tests__/tags/badge/index.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0), $ui__input_label = _unfilled_if($scope0_reason, 0), $fg__input_note = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<div>");
	_if(() => {
		if (input.label) {
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "#text/0", input.note, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</i>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/badge/index.marko/setup/input_note#1");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/badge/index.marko", "2:4");
			return 0;
		}
	}, $scope0_id, "#div/0", 1, $wg__input_label, 1, 0, 0, ["__tests__/tags/badge/index.marko/shell#0"], $scope0_reason, 0);
	_html(`</div>${_el_mark($scope0_id, "#div/0", $wg__input_label)}`);
	$fg__input_note && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/badge/index.marko/setup/input_note#1", "input_note");
	_scope($scope0_id, { input_note: _write_if($scope0_reason, 0) && ($ui__input_label || _unfilled_if($scope0_reason, 1)) && input.note }, "__tests__/tags/badge/index.marko", 0, { input_note: ["input.note"] }) || $fg__input_note && $ui__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}<button> </button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}& D m`)(" b");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `D/${_w0}& D m`)(" b")};${((_w0) => `<main>${_w0}<button> </button></main>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	badge_default({
		label: "hi",
		note: input.title
	});
	_patch_child_end();
	_html(`<button>${_text_mark($scope0_id, "#text/2", count)}</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		count,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
