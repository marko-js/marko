// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#4",
	"__tests__/template.marko/content#3"
]]];
_shells({
	"__tests__/template.marko/shell#8": "__tests__/template.marko/shell#8;D ;<em> </em>",
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7;D ;<b> </b>",
	"__tests__/template.marko/content#3": "__tests__/template.marko/content#3",
	"__tests__/template.marko/shell#6": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#8"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko/content#0": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#7"]]]],
	"__tests__/template.marko/shell#4": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko/shell#6",
		"__tests__/template.marko/content#0"
	]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";D%;<main><!></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_value = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_detail__closures = new Set();
	const $input_value__closures = new Set();
	_html("<main>");
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "#text/0", () => {
			const $scope3_reason = _scope_reason();
			const $scope3_id = _scope_id();
			_await($scope3_id, "#text/0", input.value, (value) => {
				const $scope6_id = _scope_id();
				_html(`<em>${_text_mark($scope6_id, "#text/0", value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
				_scope($scope6_id, {}, "__tests__/template.marko", "4:8");
			}, 1, 0, 1, $scope0_reason, 1);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/input_value#2", 1);
			$wi__input_value && _subscribe(_unfilled_if($scope0_reason, 1) && $input_value__closures, _scope($scope3_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:6"), _client_guard($scope0_reason, 1) && "__tests__/template.marko/subscribe/input_value#2", 0);
			$wi__input_value && _resume_branch($scope3_id);
		}, void 0, () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", input.detail, (detail) => {
				const $scope5_id = _scope_id();
				_html(`<b>${_text_mark($scope5_id, "#text/0", detail, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
				_scope($scope5_id, {}, "__tests__/template.marko", "8:10");
			}, 1, 0, 0, $scope0_reason, 0);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_detail#1", 1);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_detail__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "7:8"), _client_guard($scope0_reason, 0) && "__tests__/template.marko/subscribe/input_detail#1", 0);
			_resume_branch($scope2_id);
		}, 0, "__tests__/template.marko/content#0", "__tests__/template.marko/shell#6");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4");
	}, void 0, (err) => {
		const $scope4_reason = _scope_reason();
		const $scope4_id = _scope_id();
		_html(`<span>${_text_mark($scope4_id, "#text/0", err.message, 1, 4, 0)}</span>`);
		_scope($scope4_id, {}, "__tests__/template.marko", "13:6");
	}, 0, "__tests__/template.marko/content#3", "__tests__/template.marko/shell#4");
	_html("</main>");
	_scope($scope0_id, {
		input_detail: input.detail,
		"ClosureScopes:input_detail/5": _write_if($scope0_reason, 0) && $input_detail__closures,
		"ClosureScopes:input_value/6": $wi__input_value && _unfilled_if($scope0_reason, 1) && $input_value__closures
	}, "__tests__/template.marko", 0, { input_detail: ["input.detail"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_detail", input.detail, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_detail#5", "input_detail");
}, 1);
