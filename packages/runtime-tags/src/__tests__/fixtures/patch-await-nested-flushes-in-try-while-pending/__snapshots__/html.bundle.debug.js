// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_6*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_6*content": "__tests__/template.marko_6*content",
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content;D%c%;<div id=inner><!> <!></div>",
	"__tests__/template.marko_4*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_5*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_3*content": [[[[
		"PatchTryBody:#text/2",
		"__tests__/template.marko_4*content",
		"",
		"__tests__/template.marko_8*content"
	]]], ";D%c%l%;<div id=outer><!> <!></div><!><!>"],
	"__tests__/template.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_1*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_2*content",
		"",
		"__tests__/template.marko_7*content"
	]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_msg = _write_guard($scope0_reason, 3), $cg__input_msg = _client_guard($scope0_reason, 3), $wg__input_inner = _write_guard($scope0_reason, 4), $wi__input_msg__OR__input_inner = _write_if($scope0_reason, 0), $wg__input_outer = _write_guard($scope0_reason, 2), $wi__input_outer__OR__input_msg__OR__input_inner = _write_if($scope0_reason, 1), $wi__input_msg = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_msg__closures = new Set();
	const $input_inner__closures = new Set();
	const $input_outer__closures = new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "#text/0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", input.outer, (a) => {
				const $scope3_id = _scope_id();
				_html(`<div id=outer>${_text_mark($scope3_id, "#text/0", input.msg, $wg__input_msg, $scope0_reason, 3)} ${_text_mark($scope3_id, "#text/1", a, $wg__input_outer * 2, $scope0_reason, 2)}</div>`);
				_try($scope3_id, "#text/2", () => {
					const $scope4_reason = _scope_reason();
					const $scope4_id = _scope_id();
					_await($scope4_id, "#text/0", input.inner, (b) => {
						const $scope5_id = _scope_id();
						_html(`<div id=inner>${_text_mark($scope5_id, "#text/0", input.msg, $wg__input_msg, $scope0_reason, 3)} ${_text_mark($scope5_id, "#text/1", b, $wg__input_inner * 2, $scope0_reason, 4)}</div>`);
						_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope5_id, "__tests__/template.marko_5_input_msg#0:6/subscribe", $cg__input_msg);
						_subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope5_id, { "ClosureSignalIndex:input_msg/10": $wi__input_msg && 1 }, "__tests__/template.marko", "8:10"), $cg__input_msg && "__tests__/template.marko_5_input_msg#0:6/subscribe", $wg__input_msg || $wg__input_inner);
						$wg__input_msg || $wg__input_inner || _resume_branch($scope5_id);
					}, 1, 0, 1, 0, $scope0_reason, 4);
					_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope4_id, "__tests__/template.marko_4_input_inner#0:7/subscribe", 1);
					$wi__input_msg__OR__input_inner && _subscribe(_unfilled_if($scope0_reason, 4) && $input_inner__closures, _scope($scope4_id, { _: _scope_with_id($scope3_id) }, "__tests__/template.marko", "7:8"), _client_guard($scope0_reason, 4) && "__tests__/template.marko_4_input_inner#0:7/subscribe", 0);
					$wi__input_msg__OR__input_inner && _resume_branch($scope4_id);
				}, () => {
					_scope_reason();
					const $scope8_id = _scope_id();
					_html("<em>inner loading</em>");
				}, void 0, "__tests__/template.marko_8*content");
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_msg#0:6/subscribe", $cg__input_msg);
				_subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope3_id, {}, "__tests__/template.marko", "5:6"), $cg__input_msg && "__tests__/template.marko_3_input_msg#0:6/subscribe", $wg__input_outer || $wg__input_msg);
				$wg__input_outer || $wg__input_msg || _resume_branch($scope3_id);
			}, 1, 0, 1, 0, $scope0_reason, 2);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_outer#0:5/subscribe", 1);
			$wi__input_outer__OR__input_msg__OR__input_inner && _subscribe(_unfilled_if($scope0_reason, 2) && $input_outer__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:4"), _client_guard($scope0_reason, 2) && "__tests__/template.marko_2_input_outer#0:5/subscribe", 0);
			$wi__input_outer__OR__input_msg__OR__input_inner && _resume_branch($scope2_id);
		}, () => {
			_scope_reason();
			const $scope7_id = _scope_id();
			_html("<em>outer loading</em>");
		}, void 0, "__tests__/template.marko_7*content");
		$wi__input_outer__OR__input_msg__OR__input_inner && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2");
	}, void 0, () => {
		_scope_reason();
		const $scope6_id = _scope_id();
		_html("<em>failed</em>");
	}, 0, "__tests__/template.marko_6*content", "__tests__/template.marko_1*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#8/fill", count);
	_scope($scope0_id, {
		count,
		"ClosureScopes:input_msg/10": $wi__input_msg && _unfilled_if($scope0_reason, 3) && $input_msg__closures,
		"ClosureScopes:input_inner/11": _write_if($scope0_reason, 4) && _unfilled_if($scope0_reason, 4) && $input_inner__closures,
		"ClosureScopes:input_outer/9": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_outer__closures
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
