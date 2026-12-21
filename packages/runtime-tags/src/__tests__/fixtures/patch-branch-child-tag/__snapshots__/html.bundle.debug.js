// tags/badge.marko
const $template$1 = "<span class=badge><!><!></span>";
const $walks$1 = "D%b%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/badge.marko": "__tests__/tags/badge.marko;D%b%;<span class=badge><!><!></span>" });
var badge_default = _template("__tests__/tags/badge.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span class=badge>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}${_text_mark($scope0_id, "#text/1", input.note ? ` (${_to_text(input.note)})` : "", _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</span>`);
	_scope($scope0_id, {}, "__tests__/tags/badge.marko", 0);
});

// template.marko
const $template = "<main><!><button> </button></main>";
const $walks = "D%b D m";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b D ;<main><!><button> </button></main>",
	"__tests__/template.marko/shell#2": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`],
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5,<em>closed</em>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2), $fg__input_note = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 3);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			badge_default({
				label: input.title,
				note: input.note
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_title#3");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_note#4");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "3:4");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<em>closed</em>");
			$wi__input_show && _scope($scope2_id, {}, "__tests__/template.marko", "6:4");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#2", "__tests__/template.marko/shell#5"], $scope0_reason, 1);
	_html(`<button>${_text_mark($scope0_id, "#text/2", count)}</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_title && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_title#3", "input_title");
	$fg__input_note && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_note#4", "input_note");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		input_title: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.title,
		input_note: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.note,
		count
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		input_note: ["input.note"],
		count: "1:6"
	}) || ($fg__input_title && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 2)), $fg__input_note && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 3)));
}, 1);
