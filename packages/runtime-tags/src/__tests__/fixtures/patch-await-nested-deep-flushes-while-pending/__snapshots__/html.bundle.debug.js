// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_7*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_6*content": "__tests__/template.marko_6*content;D%c%;<div id=inner><!> <!></div>",
	"__tests__/template.marko_5*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_6*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_4*content": [[[[
		"PatchTryBody:#text/2",
		"__tests__/template.marko_5*content",
		"",
		"__tests__/template.marko_9*content"
	]]], ";D%c%l%;<div id=middle><!> <!></div><!><!>"],
	"__tests__/template.marko_3*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_4*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_2*content": [[[[
		"PatchTryBody:#text/2",
		"__tests__/template.marko_3*content",
		"",
		"__tests__/template.marko_8*content"
	]]], ";D%c%l%;<div id=outer><!> <!></div><!><!>"],
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_msg = _write_guard($scope0_reason, 4), $cg__input_msg = _client_guard($scope0_reason, 4), $wg__input_inner = _write_guard($scope0_reason, 6), $wi__input_msg__OR__input_inner = _write_if($scope0_reason, 0), $wi__input_msg = _write_if($scope0_reason, 4), $wg__input_middle = _write_guard($scope0_reason, 5), $wi__input_msg__OR__input_middle__OR__input_inner = _write_if($scope0_reason, 1), $wg__input_outer = _write_guard($scope0_reason, 3), $wi__input_outer__OR__input_msg__OR__input_middle__OR__input_inner = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_msg__closures = new Set();
	const $input_inner__closures = new Set();
	const $input_middle__closures = new Set();
	const $input_outer__closures = new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.outer, (a) => {
			const $scope2_id = _scope_id();
			_html(`<div id=outer>${_text_mark($scope2_id, "#text/0", input.msg, $wg__input_msg, $scope0_reason, 4)} ${_text_mark($scope2_id, "#text/1", a, $wg__input_outer * 2, $scope0_reason, 3)}</div>`);
			_try($scope2_id, "#text/2", () => {
				const $scope3_reason = _scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "#text/0", input.middle, (b) => {
					const $scope4_id = _scope_id();
					_html(`<div id=middle>${_text_mark($scope4_id, "#text/0", input.msg, $wg__input_msg, $scope0_reason, 4)} ${_text_mark($scope4_id, "#text/1", b, $wg__input_middle * 2, $scope0_reason, 5)}</div>`);
					_try($scope4_id, "#text/2", () => {
						const $scope5_reason = _scope_reason();
						const $scope5_id = _scope_id();
						_await($scope5_id, "#text/0", input.inner, (c) => {
							const $scope6_id = _scope_id();
							_html(`<div id=inner>${_text_mark($scope6_id, "#text/0", input.msg, $wg__input_msg, $scope0_reason, 4)} ${_text_mark($scope6_id, "#text/1", c, $wg__input_inner * 2, $scope0_reason, 6)}</div>`);
							_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope6_id, "__tests__/template.marko_6_input_msg#0:6/subscribe", $cg__input_msg);
							_subscribe(_unfilled_if($scope0_reason, 4) && $input_msg__closures, _scope($scope6_id, { "ClosureSignalIndex:input_msg/11": $wi__input_msg && 2 }, "__tests__/template.marko", "10:12"), $cg__input_msg && "__tests__/template.marko_6_input_msg#0:6/subscribe", $wg__input_msg || $wg__input_inner);
							$wg__input_msg || $wg__input_inner || _resume_branch($scope6_id);
						}, 1, 0, 1, 0, $scope0_reason, 6);
						_unfilled_if($scope0_reason, 6) && _patch_subscribe($scope5_id, "__tests__/template.marko_5_input_inner#0:8/subscribe", 1);
						$wi__input_msg__OR__input_inner && _subscribe(_unfilled_if($scope0_reason, 6) && $input_inner__closures, _scope($scope5_id, { _: _scope_with_id($scope4_id) }, "__tests__/template.marko", "9:10"), _client_guard($scope0_reason, 6) && "__tests__/template.marko_5_input_inner#0:8/subscribe", 0);
						$wi__input_msg__OR__input_inner && _resume_branch($scope5_id);
					}, () => {
						_scope_reason();
						const $scope9_id = _scope_id();
						_html("<em>inner loading</em>");
					}, void 0, "__tests__/template.marko_9*content");
					_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope4_id, "__tests__/template.marko_4_input_msg#0:6/subscribe", $cg__input_msg);
					_subscribe(_unfilled_if($scope0_reason, 4) && $input_msg__closures, _scope($scope4_id, { "ClosureSignalIndex:input_msg/11": $wi__input_msg && 1 }, "__tests__/template.marko", "7:8"), $cg__input_msg && "__tests__/template.marko_4_input_msg#0:6/subscribe", $wg__input_msg || $wg__input_middle);
					$wg__input_msg || $wg__input_middle || _resume_branch($scope4_id);
				}, 1, 0, 1, 0, $scope0_reason, 5);
				_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_middle#0:7/subscribe", 1);
				$wi__input_msg__OR__input_middle__OR__input_inner && _subscribe(_unfilled_if($scope0_reason, 5) && $input_middle__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "6:6"), _client_guard($scope0_reason, 5) && "__tests__/template.marko_3_input_middle#0:7/subscribe", 0);
				$wi__input_msg__OR__input_middle__OR__input_inner && _resume_branch($scope3_id);
			}, () => {
				_scope_reason();
				const $scope8_id = _scope_id();
				_html("<em>middle loading</em>");
			}, void 0, "__tests__/template.marko_8*content");
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_msg#0:6/subscribe", $cg__input_msg);
			_subscribe(_unfilled_if($scope0_reason, 4) && $input_msg__closures, _scope($scope2_id, {}, "__tests__/template.marko", "4:4"), $cg__input_msg && "__tests__/template.marko_2_input_msg#0:6/subscribe", $wg__input_outer || $wg__input_msg);
			$wg__input_outer || $wg__input_msg || _resume_branch($scope2_id);
		}, 1, 0, 1, 0, $scope0_reason, 3);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_outer#0:5/subscribe", 1);
		$wi__input_outer__OR__input_msg__OR__input_middle__OR__input_inner && _subscribe(_unfilled_if($scope0_reason, 3) && $input_outer__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), _client_guard($scope0_reason, 3) && "__tests__/template.marko_1_input_outer#0:5/subscribe", 0);
		$wi__input_outer__OR__input_msg__OR__input_middle__OR__input_inner && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope7_id = _scope_id();
		_html("<em>outer loading</em>");
	}, void 0, "__tests__/template.marko_7*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#9/fill", count);
	_scope($scope0_id, {
		count,
		"ClosureScopes:input_msg/11": $wi__input_msg && _unfilled_if($scope0_reason, 4) && $input_msg__closures,
		"ClosureScopes:input_inner/13": _write_if($scope0_reason, 6) && _unfilled_if($scope0_reason, 6) && $input_inner__closures,
		"ClosureScopes:input_middle/12": _write_if($scope0_reason, 5) && _unfilled_if($scope0_reason, 5) && $input_middle__closures,
		"ClosureScopes:input_outer/10": _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 3) && $input_outer__closures
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
