// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko/shell#6",
	"",
	"__tests__/template.marko/content#3"
]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#4": "__tests__/template.marko/content#4",
	"__tests__/template.marko/shell#8": "__tests__/template.marko/shell#8;D%;<div id=done><!> done</div>",
	"__tests__/template.marko/shell#7": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#8"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko/shell#6": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko/shell#7",
		"__tests__/template.marko/content#4"
	]]], ";D%;<section><!></section>"],
	"__tests__/template.marko": [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_msg = _client_guard($scope0_reason, 2), $wg__input_msg = _write_guard($scope0_reason, 2), $wi__input_promise__OR__input_msg = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_msg__closures = new Set();
	const $input_promise__closures = new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html("<section>");
		_try($scope1_id, "#text/0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", input.promise, () => {
				const $scope3_id = _scope_id();
				_html(`<div id=done>${_text_mark($scope3_id, "#text/0", input.msg, $wg__input_msg, $scope0_reason, 2)} done</div>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/input_msg#2", $cg__input_msg);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_msg__closures, _scope($scope3_id, {}, "__tests__/template.marko", "6:8"), $cg__input_msg && "__tests__/template.marko/subscribe/input_msg#2", $wg__input_msg);
				$wg__input_msg || _resume_branch($scope3_id);
			}, 1, 0, 1, $scope0_reason, 1);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_promise#1", 1);
			$wi__input_promise__OR__input_msg && _subscribe(_unfilled_if($scope0_reason, 1) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "5:6"), _client_guard($scope0_reason, 1) && "__tests__/template.marko/subscribe/input_promise#1", 0);
			$wi__input_promise__OR__input_msg && _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			const $scope5_id = _scope_id();
			_html("<p>oops</p>");
		}, 0, "__tests__/template.marko/content#4", "__tests__/template.marko/shell#7");
		_html("</section>");
		$wi__input_promise__OR__input_msg && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2");
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko/content#3");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#5", count);
	_scope($scope0_id, {
		count,
		"ClosureScopes:input_msg/9": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_msg__closures,
		"ClosureScopes:input_promise/8": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_promise__closures
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
