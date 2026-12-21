// template.marko
const $template = "<main><!><!></main>";
const $walks = "D%b%l";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#5",
	"__tests__/template.marko/content#3"
], ["PatchAwaitBody:#text/1", "__tests__/template.marko/shell#6"]]];
_shells({
	"__tests__/template.marko/shell#10": "__tests__/template.marko/shell#10;D ;<span> </span>",
	"__tests__/template.marko/shell#9": "__tests__/template.marko/shell#9;D ;<p> </p>",
	"__tests__/template.marko/shell#8": "__tests__/template.marko/shell#8;D ;<b> </b>",
	"__tests__/template.marko/content#3": "__tests__/template.marko/content#3",
	"__tests__/template.marko/shell#7": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#10"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko/shell#6": [[[[
		"PatchTryBody:#text/1",
		"__tests__/template.marko/shell#7",
		"",
		"__tests__/template.marko/content#4"
	], ["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#9"]]], ";b%b%;<!><!><!><!>"],
	"__tests__/template.marko/shell#5": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#8"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";D%b%;<main><!><!></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_a = _write_if($scope0_reason, 2), $wi__input_d = _write_if($scope0_reason, 5), $wi__input_c__OR__input_d = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_a__closures = new Set();
	const $input_d__closures = new Set();
	const $input_c__closures = new Set();
	_html("<main>");
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.a, (v) => {
			const $scope5_id = _scope_id();
			_html(`<b>${_text_mark($scope5_id, "#text/0", v, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</b>`);
			_scope($scope5_id, {}, "__tests__/template.marko", "3:6");
		}, 1, 0, 1, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_a#0", 1);
		$wi__input_a && _subscribe(_unfilled_if($scope0_reason, 2) && $input_a__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4"), _client_guard($scope0_reason, 2) && "__tests__/template.marko/subscribe/input_a#0", 0);
		$wi__input_a && _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope4_reason = _scope_reason();
		const $scope4_id = _scope_id();
		_html(`<em>${_text_mark($scope4_id, "#text/0", err.message, 1, 4, 0)}</em>`);
		_scope($scope4_id, {}, "__tests__/template.marko", "6:6");
	}, 0, "__tests__/template.marko/content#3", "__tests__/template.marko/shell#5");
	_await($scope0_id, "#text/1", input.x, (x) => {
		const $scope2_id = _scope_id();
		_await($scope2_id, "#text/0", input.c, (c) => {
			const $scope6_id = _scope_id();
			_html(`<p>${_text_mark($scope6_id, "#text/0", c, _write_guard($scope0_reason, 4), $scope0_reason, 4)}</p>`);
			_scope($scope6_id, {}, "__tests__/template.marko", "11:6");
		}, 1, 0, 1, $scope0_reason, 4);
		_try($scope2_id, "#text/1", () => {
			const $scope3_reason = _scope_reason();
			const $scope3_id = _scope_id();
			_await($scope3_id, "#text/0", input.d, (d) => {
				const $scope8_id = _scope_id();
				_html(`<span>${_text_mark($scope8_id, "#text/0", d, _write_guard($scope0_reason, 5), $scope0_reason, 5)}</span>`);
				_scope($scope8_id, {}, "__tests__/template.marko", "15:8");
			}, 1, 0, 1, $scope0_reason, 5);
			_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/input_d#2", 1);
			$wi__input_d && _subscribe(_unfilled_if($scope0_reason, 5) && $input_d__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "14:6"), _client_guard($scope0_reason, 5) && "__tests__/template.marko/subscribe/input_d#2", 0);
			$wi__input_d && _resume_branch($scope3_id);
		}, () => {
			_scope_reason();
			const $scope7_id = _scope_id();
			_html("<i>loading</i>");
		}, void 0, "__tests__/template.marko/content#4");
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_c#1", 1);
		$wi__input_c__OR__input_d && _subscribe(_unfilled_if($scope0_reason, 4) && $input_c__closures, _scope($scope2_id, {}, "__tests__/template.marko", "10:4"), _client_guard($scope0_reason, 4) && "__tests__/template.marko/subscribe/input_c#1", 0);
		$wi__input_c__OR__input_d && _resume_branch($scope2_id);
	}, 1, 0, 1, $scope0_reason, 3);
	_html("</main>");
	_scope($scope0_id, {
		"ClosureScopes:input_a/8": $wi__input_a && _unfilled_if($scope0_reason, 2) && $input_a__closures,
		"ClosureScopes:input_d/10": $wi__input_d && _unfilled_if($scope0_reason, 5) && $input_d__closures,
		"ClosureScopes:input_c/9": _write_if($scope0_reason, 4) && _unfilled_if($scope0_reason, 4) && $input_c__closures
	}, "__tests__/template.marko", 0);
}, 1);
