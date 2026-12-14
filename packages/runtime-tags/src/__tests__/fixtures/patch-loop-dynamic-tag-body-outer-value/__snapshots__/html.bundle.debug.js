// tags/card.marko
const $template$1 = "<button class=toggle>toggle</button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[], ["__tests__/tags/card.marko_0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko_0; b%;<button class=toggle>toggle</button><!><!>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/card.marko_1_input_content#0:4/setup");
			_scope($scope1_id, {}, "__tests__/tags/card.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/card.marko_0");
	$fg__input_content && _patch_render($scope0_id, "__tests__/tags/card.marko_1_input_content#0:4/setup", "input_content");
	_patch_let($scope0_id, "__tests__/tags/card.marko_0_open#5/fill", open);
	_scope($scope0_id, {
		input_content: input.content,
		open
	}, "__tests__/tags/card.marko", 0, {
		input_content: ["input.content"],
		open: "1:6"
	}) || $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_suffix = _client_guard($scope0_reason, 4), $wg__input_rows = _write_guard($scope0_reason, 2), $wg__input_suffix = _write_guard($scope0_reason, 4), $cg__input_rows = _client_guard($scope0_reason, 2), $wi__input_rows__OR__input_wrap__OR__input_suffix = _write_if($scope0_reason, 1), $wi__input_rows = _write_if($scope0_reason, 2), $ui__input_rows = _unfilled_if($scope0_reason, 2), $ui__input_rows__OR__input_wrap = _unfilled_if($scope0_reason, 0), $fg__input_wrap = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let $input_suffix__closures;
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id(), $ui__input_wrap = _unfilled_if($scope0_reason, 3);
		$input_suffix__closures ||= new Set();
		const $for_content__row_label__closures = new Set();
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 3) ? 0 : input.wrap ? card_default : "div", {}, 2, _content_resume("__tests__/template.marko_2*content", () => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason();
			_html(`<b>${_text_mark($scope2_id, "#text/0", row.label, $wg__input_rows, $scope0_reason, 2)}${_text_mark($scope2_id, "#text/1", input.suffix, $wg__input_suffix * 2, $scope0_reason, 4)}</b>`);
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_suffix#0:5/subscribe", $cg__input_suffix);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_row_label#1:3/subscribe", $cg__input_rows);
			_subscribe(_unfilled_if($scope0_reason, 2) && $for_content__row_label__closures, _subscribe(_unfilled_if($scope0_reason, 4) && $input_suffix__closures, _scope($scope2_id, { _: $wi__input_rows__OR__input_wrap__OR__input_suffix && _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:6"), $cg__input_suffix && "__tests__/template.marko_2_input_suffix#0:5/subscribe", $wg__input_rows || $wg__input_suffix), $cg__input_rows && "__tests__/template.marko_2_row_label#1:3/subscribe", $wg__input_rows || $wg__input_suffix);
			$wg__input_rows || $wg__input_suffix || _resume_branch($scope2_id);
		}, $scope1_id, ($scope) => $scope0_page ? [{ input_suffix: input.suffix }, {
			row_label: row?.label,
			_: $scope($scope0_id)
		}] : []), 0, _write_guard($scope0_reason, 3), $scope0_reason, 3, 0, void 0, 0, 0, "__tests__/template.marko_2*content");
		_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_wrap#0:4/setup");
		$wi__input_rows__OR__input_wrap__OR__input_suffix && _scope($scope1_id, {
			row_label: _write_if($scope0_reason, 3) && ($ui__input_wrap || _unfilled_if($scope0_reason, 2)) && row?.label,
			_: _scope_with_id($scope0_id),
			"ClosureScopes:row_label/8": $wi__input_rows && $for_content__row_label__closures
		}, "__tests__/template.marko", "3:2", { row_label: ["row.label", "3:6"] });
		_filled_guard($scope0_reason, 2) && (_client_branch_if("__tests__/template.marko_2*content", $scope1_id) || $ui__input_wrap) && _patch_write($scope1_id, "PatchMarkedWrite:row_label", row?.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope1_id, "__tests__/template.marko_1_row_label#3/subscribers", "row_label");
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 2);
	$fg__input_wrap && $cg__input_rows && _patch_render($scope0_id, "__tests__/template.marko_1_input_wrap#0:4/setup", "input_wrap");
	_scope($scope0_id, {
		input_wrap: $wi__input_rows && ($ui__input_rows || _unfilled_if($scope0_reason, 3)) && input.wrap,
		input_suffix: _write_if($scope0_reason, 0) && ($ui__input_rows__OR__input_wrap || _unfilled_if($scope0_reason, 4)) && input.suffix,
		"ClosureScopes:input_suffix/7": _write_if($scope0_reason, 4) && $input_suffix__closures
	}, "__tests__/template.marko", 0, {
		input_wrap: ["input.wrap"],
		input_suffix: ["input.suffix"]
	}) || ($fg__input_wrap && $ui__input_rows && _patch_write($scope0_id, "PatchMarkedWrite:input_wrap", input.wrap, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && (_client_branch_if("__tests__/template.marko_2*content", $scope0_id) || $ui__input_rows__OR__input_wrap) && _patch_write($scope0_id, "PatchMarkedWrite:input_suffix", input.suffix, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_suffix#5/subscribers", "input_suffix"));
}, 1);
