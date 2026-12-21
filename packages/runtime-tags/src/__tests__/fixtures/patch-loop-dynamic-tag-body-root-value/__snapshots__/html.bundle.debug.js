// tags/card.marko
const $template$1 = "<button class=toggle>toggle</button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0; b%;<button class=toggle>toggle</button><!><!>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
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

// template.marko
const $template = "<main></main>";
const $walks = " b";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": "__tests__/template.marko; ;<main></main>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 4), $wg__input_rows = _write_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 4), $cg__input_rows = _client_guard($scope0_reason, 2), $wi__input_rows__OR__input_on__OR__input_note = _write_if($scope0_reason, 1), $wi__input_rows = _write_if($scope0_reason, 2), $ui__input_rows = _unfilled_if($scope0_reason, 2), $ui__input_rows__OR__input_on = _unfilled_if($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let $input_note__closures;
	_html("<main>");
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id(), $ui__input_on = _unfilled_if($scope0_reason, 3);
		$input_note__closures ||= new Set();
		const $for_content__row_label__closures = new Set();
		_filled_guard($scope0_reason, 2) && $ui__input_on && _patch_write($scope1_id, "PatchMarkedWrite:row_label", row?.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope1_id, "__tests__/template.marko/subscribers/row_label#6", "row_label");
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 3) ? 0 : input.on ? card_default : "div", {}, 2, _content_resume("__tests__/template.marko/content#0", () => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason();
			_html(`<em>${_text_mark($scope2_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 4)} ${_text_mark($scope2_id, "#text/1", row.label, $wg__input_rows * 2, $scope0_reason, 2)}</em>`);
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_note#1", $cg__input_note);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/row_label#2", $cg__input_rows);
			_subscribe(_unfilled_if($scope0_reason, 2) && $for_content__row_label__closures, _subscribe(_unfilled_if($scope0_reason, 4) && $input_note__closures, _scope($scope2_id, { _: $wi__input_rows__OR__input_on__OR__input_note && _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:8"), $cg__input_note && "__tests__/template.marko/subscribe/input_note#1", $wg__input_rows || $wg__input_note), $cg__input_rows && "__tests__/template.marko/subscribe/row_label#2", $wg__input_rows || $wg__input_note);
			$wg__input_rows || $wg__input_note || _resume_branch($scope2_id);
		}, $scope1_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#5", "input_note"), { input_note: input.note }), $scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope1_id, "PatchMarkedWrite:row_label", row?.label) && _patch_subscribers($scope1_id, "__tests__/template.marko/subscribers/row_label#6", "row_label"), {
			row_label: row?.label,
			_: $scope($scope0_id)
		})]), 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
		_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_on#4");
		$wi__input_rows__OR__input_on__OR__input_note && _scope($scope1_id, {
			row_label: _write_if($scope0_reason, 3) && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && row?.label,
			_: _scope_with_id($scope0_id),
			"ClosureScopes:row_label/8": $wi__input_rows && $for_content__row_label__closures
		}, "__tests__/template.marko", "3:4", { row_label: ["row.label", "3:8"] });
	}, "id", $scope0_id, "#main/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", $scope0_reason, 2);
	_html(`</main>${_el_mark($scope0_id, "#main/0")}`);
	$fg__input_on && $cg__input_rows && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on#4", "input_on");
	_scope($scope0_id, {
		input_on: $wi__input_rows && ($ui__input_rows || _unfilled_if($scope0_reason, 3)) && input.on,
		input_note: _write_if($scope0_reason, 0) && ($ui__input_rows__OR__input_on || _unfilled_if($scope0_reason, 4)) && input.note,
		"ClosureScopes:input_note/7": _write_if($scope0_reason, 4) && $input_note__closures
	}, "__tests__/template.marko", 0, {
		input_on: ["input.on"],
		input_note: ["input.note"]
	}) || ($fg__input_on && $ui__input_rows && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && $ui__input_rows__OR__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#5", "input_note"));
}, 1);
