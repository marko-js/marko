// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko/shell#6",
	"",
	"__tests__/template.marko/content#4"
]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#9": "__tests__/template.marko/shell#9;D%;<div id=done><!> done</div>",
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6; ;<section></section>",
	"__tests__/template.marko": [$setup, "; D l%;<button> </button><!><!>"],
	"__tests__/template.marko/shell#7": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#9"]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_msg = _client_guard($scope0_reason, 4), $wg__input_msg = _write_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show__OR__input_promise__OR__input_msg = _write_if($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 2), $ui__input_promise = _unfilled_if($scope0_reason, 3), $ui__input_msg = _unfilled_if($scope0_reason, 4), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_msg__closures = new Set();
	const $input_promise__closures = new Set();
	const $input_show__closures = new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html("<section>");
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_await($scope2_id, "#text/0", input.promise, () => {
					const $scope3_id = _scope_id();
					_html(`<div id=done>${_text_mark($scope3_id, "#text/0", input.msg, $wg__input_msg, $scope0_reason, 4)} done</div>`);
					_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/input_msg#3", $cg__input_msg);
					_subscribe(_unfilled_if($scope0_reason, 4) && $input_msg__closures, _scope($scope3_id, {}, "__tests__/template.marko", "6:8"), $cg__input_msg && "__tests__/template.marko/subscribe/input_msg#3", $wg__input_msg);
					$wg__input_msg || _resume_branch($scope3_id);
				}, 1, 0, 0, $scope0_reason, 3);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_promise#2", 1);
				$wi__input_show__OR__input_promise__OR__input_msg && _subscribe(_unfilled_if($scope0_reason, 3) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "5:6"), _client_guard($scope0_reason, 3) && "__tests__/template.marko/subscribe/input_promise#2", 0);
				$wi__input_show__OR__input_promise__OR__input_msg && _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#section/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#7"], $scope0_reason, 2);
		_html(`</section>${_el_mark($scope1_id, "#section/0", $wg__input_show)}`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_show#1", $cg__input_show);
		$wi__input_show__OR__input_promise__OR__input_msg && _subscribe(_unfilled_if($scope0_reason, 2) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), $cg__input_show && "__tests__/template.marko/subscribe/input_show#1", $wg__input_show);
		$wg__input_show || $wi__input_show__OR__input_promise__OR__input_msg && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko/content#4");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#5", count);
	_scope($scope0_id, {
		input_promise: $wi__input_show && ($ui__input_show || $ui__input_promise) && input.promise,
		input_msg: $wi__input_show && ($ui__input_show || $ui__input_msg) && input.msg,
		count,
		"ClosureScopes:input_msg/11": _write_if($scope0_reason, 4) && ($ui__input_msg || $ui__input_show) && $input_msg__closures,
		"ClosureScopes:input_promise/10": _write_if($scope0_reason, 3) && ($ui__input_promise || $ui__input_show) && $input_promise__closures,
		"ClosureScopes:input_show/9": $wi__input_show && $ui__input_show && $input_show__closures
	}, "__tests__/template.marko", 0, {
		input_promise: ["input.promise"],
		input_msg: ["input.msg"],
		count: "1:6"
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 3)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_promise#8", "input_promise"), _filled_guard($scope0_reason, 4) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_msg", input.msg, !_server_guard($scope0_reason, 4)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_msg#10", "input_msg"));
}, 1);
