// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_4*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D%l%;<div id=done><!> done</div><!><!>",
	"__tests__/template.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_1*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_2*content",
		"__tests__/template.marko_5*content"
	]]], ";D%;<section><!></section>"],
	"__tests__/template.marko": [$setup, "; D l%;<button> </button><!><!>"],
	"__tests__/template.marko_6*shell": "__tests__/template.marko_6*shell !;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_msg = _client_guard($scope0_reason, 3), $wg__input_msg = _write_guard($scope0_reason, 3), $wg__input_show = _write_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 4), $wi__input_promise__OR__input_msg__OR__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_msg__closures = new Set();
	const $input_show__closures = new Set();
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
				_html(`<div id=done>${_text_mark($scope3_id, "#text/0", input.msg, $wg__input_msg, $scope0_reason, 3)} done</div>`);
				_if(() => {
					if (input.show) {
						const $scope6_id = _scope_id();
						let open = true;
						_if(() => {
							if (open) {
								const $scope7_id = _scope_id();
								_html(`<p>${_escape(boom("late"))}</p>`);
								_scope($scope7_id, {}, "__tests__/template.marko", "13:12");
								return 0;
							}
						}, $scope6_id, "#text/0", 1, 1, 0, 0, 1);
						_patch_let($scope6_id, "__tests__/template.marko_6_open#1/fill", open);
						_scope($scope6_id, {}, "__tests__/template.marko", "11:10");
						return 0;
					}
				}, $scope3_id, "#text/1", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko_6*shell"], $scope0_reason, 4);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_msg#0:6/subscribe", $cg__input_msg);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_show#0:7/subscribe", $cg__input_show);
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_show__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope3_id, {}, "__tests__/template.marko", "9:8"), $cg__input_msg && "__tests__/template.marko_3_input_msg#0:6/subscribe", $wg__input_msg || $wg__input_show), $cg__input_show && "__tests__/template.marko_3_input_show#0:7/subscribe", $wg__input_msg || $wg__input_show);
				$wg__input_msg || $wg__input_show || _resume_branch($scope3_id);
			}, 1, 0, 1, 0, $scope0_reason, 2);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_promise#0:5/subscribe", 1);
			$wi__input_promise__OR__input_msg__OR__input_show && _subscribe(_unfilled_if($scope0_reason, 2) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "8:6"), _client_guard($scope0_reason, 2) && "__tests__/template.marko_2_input_promise#0:5/subscribe", 0);
			$wi__input_promise__OR__input_msg__OR__input_show && _resume_branch($scope2_id);
		}, void 0, (err) => {
			const $scope5_reason = _scope_reason();
			const $scope5_id = _scope_id();
			_html(`<p>${_text_mark($scope5_id, "#text/0", err.message, 1, 4, 0)}</p>`);
			_scope($scope5_id, {}, "__tests__/template.marko", "16:8");
		}, 0, "__tests__/template.marko_5*content", "__tests__/template.marko_2*content");
		_html("</section>");
		$wi__input_promise__OR__input_msg__OR__input_show && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2");
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko_4*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#8/fill", count);
	_scope($scope0_id, {
		count,
		"ClosureScopes:input_msg/10": _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 3) && $input_msg__closures,
		"ClosureScopes:input_show/11": _write_if($scope0_reason, 4) && _unfilled_if($scope0_reason, 4) && $input_show__closures,
		"ClosureScopes:input_promise/9": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_promise__closures
	}, "__tests__/template.marko", 0, { count: "4:6" });
}, 1);
