// template.marko
const $template = "<form method=POST action=/chat><input name=msg><button>Send</button><!></form><!><!>";
const $walks = " D b b%l%c";
const $setup = [[[
	"PatchTryBody:#text/4",
	"__tests__/template.marko_2*content",
	"",
	"__tests__/template.marko_3*content"
]], ["__tests__/template.marko_0_send#14"]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content;D ;<ul> </ul>",
	"__tests__/template.marko_2_#text#0/await": "__tests__/template.marko_2_#text#0/await;D ;<ul> </ul>",
	"__tests__/template.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_4*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; D b b%l%;<form method=POST action=/chat><input name=msg><button>Send</button><!></form><!><!>"],
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell;D ;<p> </p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_flash_issues_msg = _write_guard($scope0_reason, 1), $wi__input_thread = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_thread__closures = new Set();
	let [send, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#13/action");
	_html(`<form method=POST action=/chat><input${_attr_input_value($scope0_id, "#input/1", input.flash?.values?.msg, 0, 1, $scope0_reason, 0)} name=msg>${_el_mark($scope0_id, "#input/1", _write_guard($scope0_reason, 0))}<button${_attr("disabled", pending)}>Send</button>${_el_mark($scope0_id, "#button/2")}`);
	_if(() => {
		if (input.flash?.issues?.msg) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "#text/0", input.flash.issues.msg, $wg__input_flash_issues_msg, $scope0_reason, 1)}</p>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_flash_issues_msg#0:11/setup");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:4");
			return 0;
		}
	}, $scope0_id, "#text/3", 1, $wg__input_flash_issues_msg, 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	_html(`</form>${_el_mark($scope0_id, "#form/0")}`);
	_try($scope0_id, "#text/4", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "#text/0", input.thread, (thread) => {
			const $scope4_id = _scope_id();
			_html(`<ul>${_text_mark($scope4_id, "#text/0", thread, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</ul>`);
			_scope($scope4_id, {}, "__tests__/template.marko", "10:4");
		}, 1, 2, 1, 0, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_thread#0:12/subscribe", 1);
		$wi__input_thread && _subscribe(_unfilled_if($scope0_reason, 2) && $input_thread__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "9:2"), _client_guard($scope0_reason, 2) && "__tests__/template.marko_2_input_thread#0:12/subscribe", 0);
		$wi__input_thread && _resume_branch($scope2_id);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<i>loading</i>");
	}, void 0, "__tests__/template.marko_3*content");
	_script($scope0_id, "__tests__/template.marko_0_send#14");
	_scope($scope0_id, {
		send,
		"ClosureScopes:input_thread/17": $wi__input_thread && _unfilled_if($scope0_reason, 2) && $input_thread__closures
	}, "__tests__/template.marko", 0, { send: "1:10" });
}, 1);
