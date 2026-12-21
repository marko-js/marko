// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#9": "__tests__/template.marko/shell#9,done",
	"__tests__/template.marko/shell#7": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#9"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; D l%;<button> </button><!><!>",
	"__tests__/template.marko/shell#5": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko/shell#7",
		"__tests__/template.marko/content#1"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show__OR__input_promise = _write_if($scope0_reason, 0), $ui__input_promise = _unfilled_if($scope0_reason, 3), $sg__input_title = _server_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_title__closures;
	let $input_promise__closures;
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_title__closures ||= new Set();
			$input_promise__closures ||= new Set();
			_try($scope1_id, "#text/0", () => {
				const $scope3_reason = _scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "#text/0", input.promise, () => {
					const $scope4_id = _scope_id();
					_html("done");
				}, 1, 0, 0, $scope0_reason, 3);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/input_promise#3", 1);
				$wi__input_show__OR__input_promise && _subscribe(_unfilled_if($scope0_reason, 3) && $input_promise__closures, _scope($scope3_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:4"), _client_guard($scope0_reason, 3) && "__tests__/template.marko/subscribe/input_promise#3", 0);
				$wi__input_show__OR__input_promise && _resume_branch($scope3_id);
			}, void 0, (err) => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "#text/0", err.message, 1, 4, 0)} ${_text_mark($scope2_id, "#text/1", input.title, _write_guard($scope0_reason, 2) * 2, $scope0_reason, 2)}</em>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_title#2", $cg__input_title);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_title__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "6:6"), $cg__input_title && "__tests__/template.marko/subscribe/input_title#2");
			}, 0, "__tests__/template.marko/content#1", "__tests__/template.marko/shell#7");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#5"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#4", count);
	_scope($scope0_id, {
		input_title: (!$sg__input_title || $ui__input_show || $input_title__closures) && input.title,
		input_promise: _write_if($scope0_reason, 1) && ($ui__input_show || $ui__input_promise) && input.promise,
		count,
		"ClosureScopes:input_title/9": _write_if($scope0_reason, 2) && $input_title__closures,
		"ClosureScopes:input_promise/10": _write_if($scope0_reason, 3) && ($ui__input_promise || $ui__input_show) && $input_promise__closures
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		input_promise: ["input.promise"],
		count: "1:6"
	}) || (_filled_guard($scope0_reason, 2) && (!$sg__input_title || $ui__input_show || $input_title__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !$sg__input_title) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_title#6", "input_title"), _filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 3)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_promise#8", "input_promise"));
}, 1);
