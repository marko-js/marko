// box-a.marko
const $template$2 = "<div class=a><!></div>";
const $walks$2 = "D%l";
const $setup$2 = [[]];
_shells({ "__tests__/box-a.marko": "__tests__/box-a.marko;D%;<div class=a><!></div>" });
var box_a_default = _template("__tests__/box-a.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div class=a>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/box-a.marko", 0);
});

// box-b.marko
const $template$1 = "<p class=b><!></p>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/box-b.marko": "__tests__/box-b.marko;D%;<p class=b><!></p>" });
var box_b_default = _template("__tests__/box-b.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<p class=b>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</p>");
	_scope($scope0_id, {}, "__tests__/box-b.marko", 0);
});

// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
const $setup = [[]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content; ; ",
	"__tests__/template.marko": "__tests__/template.marko;D%;<main><!></main>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_text = _client_guard($scope0_reason, 2), $wg__input_text = _write_guard($scope0_reason, 2), $ui__input_mode = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_text__closures = new Set();
	_html("<main>");
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.mode === "a" ? box_a_default : box_b_default, {}, 2, _content("__tests__/template.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(_text_mark($scope1_id, "#text/0", input.text, $wg__input_text, $scope0_reason, 2));
		$cg__input_text && _patch_render($scope1_id, "__tests__/template.marko_1_input_text#0:4/subscribe");
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_text__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:6"), $cg__input_text && "__tests__/template.marko_1_input_text#0:4/subscribe", $wg__input_text);
		$wg__input_text || _resume_branch($scope1_id);
	}, $scope0_id, 0), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_html("</main>");
	_scope($scope0_id, {
		input_text: _write_if($scope0_reason, 1) && ($ui__input_mode || _unfilled_if($scope0_reason, 2)) && input.text,
		"ClosureScopes:input_text/5": _write_if($scope0_reason, 2) && $input_text__closures
	}, "__tests__/template.marko", 0, { input_text: ["input.text"] }) || _filled_guard($scope0_reason, 2) && $ui__input_mode && _patch_write($scope0_id, "PatchMarkedWrite:input_text", input.text, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_text#4/subscribers", "input_text");
}, 1);
