// template.marko
const $template = "<a href=/next> </a><!><!>";
const $walks = " D l%c";
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_2*content"
]], ["__tests__/template.marko_0_go#7"]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<b> </b>",
	"__tests__/template.marko_1_#text#0/await": "__tests__/template.marko_1_#text#0/await;D ;<b> </b>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; D l%;<a href=/next> </a><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_wait = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_wait__closures = new Set();
	let [go, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#6/action");
	_html(`<a href=/next>${_text_mark($scope0_id, "#text/1", pending ? "going" : "idle")}</a>${_el_mark($scope0_id, "#a/0")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.wait, (x) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "#text/0", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "4:4");
		}, 1, 2, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_wait#0:5/subscribe", 1);
		$wi__input_wait && _subscribe(_unfilled_if($scope0_reason, 0) && $input_wait__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), _client_guard($scope0_reason, 0) && "__tests__/template.marko_1_input_wait#0:5/subscribe", 0);
		$wi__input_wait && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<i>loading</i>");
	}, void 0, "__tests__/template.marko_2*content");
	_script($scope0_id, "__tests__/template.marko_0_go#7");
	_scope($scope0_id, {
		go,
		"ClosureScopes:input_wait/9": $wi__input_wait && _unfilled_if($scope0_reason, 0) && $input_wait__closures
	}, "__tests__/template.marko", 0, { go: "1:10" });
}, 1);
