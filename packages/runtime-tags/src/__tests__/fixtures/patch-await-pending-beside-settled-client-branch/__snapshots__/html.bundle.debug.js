// tags/card.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !;b%;<!><!><!>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/card.marko/setup/input_content#1");
			_scope($scope1_id, {}, "__tests__/tags/card.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	$fg__input_content && _patch_render($scope0_id, "__tests__/tags/card.marko/setup/input_content#1", "input_content");
	_patch_let($scope0_id, "__tests__/tags/card.marko/fill/open#0", open);
	_scope($scope0_id, { input_content: input.content }, "__tests__/tags/card.marko", 0, { input_content: ["input.content"] }) || $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = [[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#4"], ["PatchAwaitBody:#text/1", "__tests__/template.marko/shell#7"]]];
_shells({
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7; ; ",
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, ";b%b%;<!><!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 4), $wg__input_v = _write_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 4), $cg__input_v = _client_guard($scope0_reason, 2), $cg__input_tag = _client_guard($scope0_reason, 3), $wg__input_tag = _write_guard($scope0_reason, 3), $wi__input_v__OR__input_tag__OR__input_note = _write_if($scope0_reason, 1), $ui__input_tag2 = _unfilled_if($scope0_reason, 3), $wi__input_tag = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	const $input_tag__closures = new Set();
	_await($scope0_id, "#text/0", input.v, (v) => {
		const $scope1_id = _scope_id(), $ui__input_tag = _unfilled_if($scope0_reason, 3);
		const $await_content__v__closures = new Set();
		_filled_guard($scope0_reason, 2) && $ui__input_tag && _patch_write($scope1_id, "PatchMarkedWrite:v", v, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope1_id, "__tests__/template.marko/subscribers/v#6", "v");
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 3) ? 0 : input.tag || card_default, {}, 2, _content_resume("__tests__/template.marko/content#1", () => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason();
			_html(`<em>${_text_mark($scope2_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 4)} ${_text_mark($scope2_id, "#text/1", v, $wg__input_v * 2, $scope0_reason, 2)}</em>`);
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_note#2", $cg__input_note);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/v#3", $cg__input_v);
			_subscribe(_unfilled_if($scope0_reason, 2) && $await_content__v__closures, _subscribe(_unfilled_if($scope0_reason, 4) && $input_note__closures, _scope($scope2_id, { _: $wi__input_v__OR__input_tag__OR__input_note && _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:6"), $cg__input_note && "__tests__/template.marko/subscribe/input_note#2", $wg__input_v || $wg__input_note), $cg__input_v && "__tests__/template.marko/subscribe/v#3", $wg__input_v || $wg__input_note);
			$wg__input_v || $wg__input_note || _resume_branch($scope2_id);
		}, $scope1_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#5", "input_note"), { input_note: input.note }), $scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope1_id, "PatchMarkedWrite:v", v) && _patch_subscribers($scope1_id, "__tests__/template.marko/subscribers/v#6", "v"), {
			v,
			_: $scope($scope0_id)
		})]), 0, $wg__input_tag, $scope0_reason, 3);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_tag#0", $cg__input_tag);
		$wi__input_v__OR__input_tag__OR__input_note && _subscribe($ui__input_tag && $input_tag__closures, _scope($scope1_id, {
			v: $wi__input_tag && ($ui__input_tag || _unfilled_if($scope0_reason, 2)) && v,
			"ClosureScopes:v/10": _write_if($scope0_reason, 2) && $await_content__v__closures
		}, "__tests__/template.marko", "2:2", { v: "2:8" }), $cg__input_tag && "__tests__/template.marko/subscribe/input_tag#0", $wg__input_tag);
		$wg__input_tag || $wi__input_v__OR__input_tag__OR__input_note && _resume_branch($scope1_id);
	}, 1, 0, 1, $scope0_reason, 2);
	_await($scope0_id, "#text/1", input.w, (w) => {
		const $scope3_id = _scope_id();
		_html(_text_mark($scope3_id, "#text/0", w, _write_guard($scope0_reason, 5) * 2, $scope0_reason, 5));
		_scope($scope3_id, {}, "__tests__/template.marko", "5:2");
	}, 1, 0, 1, $scope0_reason, 5);
	_scope($scope0_id, {
		input_note: $wi__input_tag && ($ui__input_tag2 || _unfilled_if($scope0_reason, 4)) && input.note,
		"ClosureScopes:input_note/9": _write_if($scope0_reason, 4) && $input_note__closures,
		"ClosureScopes:input_tag/8": $wi__input_tag && $ui__input_tag2 && $input_tag__closures
	}, "__tests__/template.marko", 0, { input_note: ["input.note"] }) || _filled_guard($scope0_reason, 4) && $ui__input_tag2 && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#5", "input_note");
}, 1);
