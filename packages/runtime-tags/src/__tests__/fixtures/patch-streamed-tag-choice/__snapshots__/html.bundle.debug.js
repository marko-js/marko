// tags/label.marko
const $template$2 = "<p> </p>";
const $walks$2 = "D l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/label.marko": "__tests__/tags/label.marko;D ;<p> </p>" });
var label_default = _template("__tests__/tags/label.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.value, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_scope($scope0_id, {}, "__tests__/tags/label.marko", 0);
});

// tags/empty.marko
const $template$1 = "<b>empty</b>";
const $walks$1 = "b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/empty.marko": "__tests__/tags/empty.marko,<b>empty</b>" });
var empty_default = _template("__tests__/tags/empty.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<b>empty</b>");
});

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_3*content"
]]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;b%;<!><!><!>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";b%b%;<!><!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_show = _client_guard($scope0_reason, 4), $wg__input_show__OR__input_message = _write_guard($scope0_reason, 1), $ui__input_show__OR__input_message = _unfilled_if($scope0_reason, 1), $wi__input_show__OR__input_message = _write_if($scope0_reason, 1), $ui__input_show__OR__input_title = _unfilled_if($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 4), $ui__input_title__OR__input_message = _unfilled_if($scope0_reason, 2), $fg__input_show = _filled_guard($scope0_reason, 4), $fg__input_title = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	const $input_show__closures = new Set();
	const $input_message__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.show ? label_default : empty_default, { value: input.title }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_try($scope0_id, "#text/1", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.message, (message) => {
			const $scope2_id = _scope_id(), $ui__input_show = _unfilled_if($scope0_reason, 4), $fg__input_message = _filled_guard($scope0_reason, 6);
			$fg__input_message && $ui__input_show && _patch_write($scope2_id, "PatchMarkedWrite:message", message, !_server_guard($scope0_reason, 6));
			_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.show ? label_default : empty_default, { value: message }, 9, 0, 0, $wg__input_show__OR__input_message, $scope0_reason, 1);
			_unfilled_if($scope0_reason, 4) && $cg__input_show && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_show#0:4/subscribe");
			_patch_render($scope2_id, "__tests__/template.marko_2_input_show#0:4_message#2/setup", ((_filled_guard($scope0_reason, 4) ? " ^^input_show" : "") + ($fg__input_message ? " message" : "")).slice(1), $scope0_reason, 1);
			$wi__input_show__OR__input_message && _subscribe($ui__input_show && $input_show__closures, _scope($scope2_id, { message: $wi__input_show && _unfilled_if($scope0_reason, 1) && message }, "__tests__/template.marko", "6:4", { message: "6:10" }), $cg__input_show && "__tests__/template.marko_2_input_show#0:4/subscribe", $wg__input_show__OR__input_message);
		}, 1, 0, 1, 1, $scope0_reason, 6);
		_unfilled_if($scope0_reason, 6) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_message#0:7/subscribe", 1);
		$wi__input_show__OR__input_message && _subscribe(_unfilled_if($scope0_reason, 6) && $input_message__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2"), _client_guard($scope0_reason, 6) && "__tests__/template.marko_1_input_message#0:7/subscribe", 0);
		$wi__input_show__OR__input_message && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/template.marko_3*content");
	(!$cg__input_show || !_client_guard($scope0_reason, 5)) && _patch_render($scope0_id, "__tests__/template.marko_0_input_show#4_input_title#5/setup", (($fg__input_show ? " input_show" : "") + ($fg__input_title ? " input_title" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_show: _write_if($scope0_reason, 2) && ($ui__input_title__OR__input_message || $ui__input_show__OR__input_title || $ui__input_show__OR__input_message) && input.show,
		input_title: $wi__input_show && $ui__input_show__OR__input_title && input.title,
		"ClosureScopes:input_show/8": $wi__input_show && ($ui__input_show__OR__input_title || $ui__input_show__OR__input_message) && $input_show__closures,
		"ClosureScopes:input_message/9": _write_if($scope0_reason, 6) && $ui__input_show__OR__input_message && $input_message__closures
	}, "__tests__/template.marko", 0, {
		input_show: ["input.show"],
		input_title: ["input.title"]
	}) || ($fg__input_show && $ui__input_title__OR__input_message && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !_server_guard($scope0_reason, 4)), $fg__input_title && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 5)));
}, 1);
