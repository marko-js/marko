// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_4*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content __tests__/template.marko_1_open#0:5/subscribe;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, "; b%;<button>toggle</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise = _write_guard($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 0), $cg__input_promise = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = new Set();
	const $open__closures = new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (open) {
				const $scope2_id = _scope_id();
				_try($scope2_id, "#text/0", () => {
					_scope_reason();
					const $scope3_id = _scope_id();
					_await($scope3_id, "#text/0", input.promise, (n) => {
						const $scope6_id = _scope_id();
						_html(`<i>${_text_mark($scope6_id, "#text/0", n, $wg__input_promise)}</i>`);
						$wi__input_promise && _scope($scope6_id, {}, "__tests__/template.marko", "6:8");
					}, $wg__input_promise, 1, 0, 0, $scope0_reason, 0);
					$cg__input_promise && _patch_render($scope3_id, "__tests__/template.marko_3_input_promise#0:4/subscribe");
					_subscribe($wi__input_promise && $input_promise__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "5:6"), $cg__input_promise && "__tests__/template.marko_3_input_promise#0:4/subscribe", 0);
					$wg__input_promise && _resume_branch($scope3_id);
				}, void 0, () => {
					_scope_reason();
					const $scope5_id = _scope_id();
					_html("<em>caught</em>");
				}, 0, "__tests__/template.marko_5*content");
				_scope($scope2_id, {}, "__tests__/template.marko", "4:4");
				return 0;
			}
		}, $scope1_id, "#text/0");
		_subscribe($open__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), "__tests__/template.marko_1_open#0:5/subscribe");
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("<b>loading</b>");
	}, void 0, "__tests__/template.marko_4*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#5/fill", open);
	_scope($scope0_id, {
		input_promise: input.promise,
		open,
		"ClosureScopes:input_promise/6": $wi__input_promise && $input_promise__closures,
		"ClosureScopes:open/7": $open__closures
	}, "__tests__/template.marko", 0, {
		input_promise: ["input.promise"],
		open: "1:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_promise#4/subscribers", "input_promise");
}, 1);
