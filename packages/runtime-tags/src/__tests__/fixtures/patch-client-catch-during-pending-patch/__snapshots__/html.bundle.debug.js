// template.marko
const $template = "<button>retry <!></button><!><output> </output>";
const $walks = " Db%l%bD l";
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_4*content",
	"__tests__/template.marko_3*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content;D ;<p> </p>",
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D%c%;<em><!> <!></em>",
	"__tests__/template.marko_1*content": [[[
		["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"],
		["PatchAwaitBody:#text/1", "__tests__/template.marko_5*content"],
		"__tests__/template.marko_1_attempt#0:9/subscribe"
	]], ";b%b%;<!><!><!><!>"],
	"__tests__/template.marko": [$setup, "; Db%l%bD ;<button>retry <!></button><!><output> </output>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_msg = _client_guard($scope0_reason, 1), $wg__input_promise = _write_guard($scope0_reason, 0), $wg__input_msg = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_msg__closures = new Set();
	const $input_promise__closures = new Set();
	const $input_second__closures = new Set();
	const $attempt__closures = new Set();
	let attempt = 1;
	_html(`<button>retry ${_text_mark($scope0_id, "#text/1", attempt, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.promise, (v) => {
			const $scope2_id = _scope_id();
			_html(`<em>${_text_mark($scope2_id, "#text/0", v, $wg__input_promise, $scope0_reason, 0)} ${_text_mark($scope2_id, "#text/1", input.msg, $wg__input_msg * 2, $scope0_reason, 1)}</em>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_msg#0:7/subscribe", $cg__input_msg);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_msg__closures, _scope($scope2_id, {}, "__tests__/template.marko", "5:4"), $cg__input_msg && "__tests__/template.marko_2_input_msg#0:7/subscribe", $wg__input_promise || $wg__input_msg);
			$wg__input_promise || $wg__input_msg || _resume_branch($scope2_id);
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_await($scope1_id, "#text/1", attempt === 1 ? input.second : Promise.reject(new Error("nope")), (w) => {
			const $scope5_id = _scope_id();
			_html(`<p>${_text_mark($scope5_id, "#text/0", w)}</p>`);
			_scope($scope5_id, {}, "__tests__/template.marko", "8:4");
		}, 1, 1, 1);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_promise#0:6/subscribe", 1);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_second#0:8/subscribe", 1);
		_patch_render($scope1_id, "__tests__/template.marko_1_input_second#0:8_attempt#0:9/setup", _filled_guard($scope0_reason, 2) && "^input_second");
		_subscribe($attempt__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_second__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), _client_guard($scope0_reason, 0) && "__tests__/template.marko_1_input_promise#0:6/subscribe", 0), _client_guard($scope0_reason, 2) && "__tests__/template.marko_1_input_second#0:8/subscribe", 0), "__tests__/template.marko_1_attempt#0:9/subscribe", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("Loading");
	}, (err) => {
		const $scope4_reason = _scope_reason();
		const $scope4_id = _scope_id();
		_html(`<b>${_text_mark($scope4_id, "#text/0", err.message, 1, 4, 0)}</b>`);
		_scope($scope4_id, {}, "__tests__/template.marko", "11:4");
	}, "__tests__/template.marko_3*content", "__tests__/template.marko_4*content", "__tests__/template.marko_1*content");
	_html(`<output>${_text_mark($scope0_id, "#text/3", input.msg, $wg__input_msg, $scope0_reason, 1)}</output>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_attempt#9/fill", attempt);
	_scope($scope0_id, {
		input_second: input.second,
		attempt,
		"ClosureScopes:input_msg/11": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_msg__closures,
		"ClosureScopes:input_promise/10": _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_promise__closures,
		"ClosureScopes:input_second/12": _write_if($scope0_reason, 2) && $input_second__closures,
		"ClosureScopes:attempt/13": $attempt__closures
	}, "__tests__/template.marko", 0, {
		input_second: ["input.second"],
		attempt: "1:6"
	}) || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_second", input.second, !_server_guard($scope0_reason, 2));
}, 1);
