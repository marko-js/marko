// template.marko
const $template = "<main><!><button>x</button></main>";
const $walks = "D%b l";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#7",
	"",
	"__tests__/template.marko/content#4"
]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#9": "__tests__/template.marko/shell#9;D ;<b> </b>",
	"__tests__/template.marko/content#5": "__tests__/template.marko/content#5",
	"__tests__/template.marko/shell#8": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#9"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko/shell#7": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko/shell#8",
		"__tests__/template.marko/content#5"
	], "__tests__/template.marko/subscribe/pending#1"]], ";D%b%;<div><!><!></div>"],
	"__tests__/template.marko": [$setup, ";D%b ;<main><!><button>x</button></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_a = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_a__closures = new Set();
	const $pending__closures = new Set();
	let pending = null;
	_html("<main>");
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<div>");
		_try($scope1_id, "#text/0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", input.a, (a) => {
				const $scope6_id = _scope_id();
				_html(`<b>${_text_mark($scope6_id, "#text/0", a, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
				_scope($scope6_id, {}, "__tests__/template.marko", "6:10");
			}, 1, 0, 1, $scope0_reason, 0);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_a#2", 1);
			$wi__input_a && _subscribe(_unfilled_if($scope0_reason, 0) && $input_a__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "5:8"), _client_guard($scope0_reason, 0) && "__tests__/template.marko/subscribe/input_a#2", 0);
			$wi__input_a && _resume_branch($scope2_id);
		}, void 0, (e) => {
			const $scope5_reason = _scope_reason();
			const $scope5_id = _scope_id();
			_html(`<s>${_text_mark($scope5_id, "#text/0", e.message, 1, 4, 0)}</s>`);
			_scope($scope5_id, {}, "__tests__/template.marko", "7:10");
		}, 0, "__tests__/template.marko/content#5", "__tests__/template.marko/shell#8");
		_if(() => {
			if (pending) {
				const $scope3_id = _scope_id();
				_await($scope3_id, "#text/0", pending, (c) => {
					const $scope7_id = _scope_id();
					_html(`<em>${_text_mark($scope7_id, "#text/0", c)}</em>`);
					_scope($scope7_id, {}, "__tests__/template.marko", "10:10");
				}, void 0, 1);
				_subscribe($pending__closures, _scope($scope3_id, { "ClosureSignalIndex:pending/7": 1 }, "__tests__/template.marko", "9:8"), "__tests__/template.marko/subscribe/pending#3", 0);
				return 0;
			}
		}, $scope1_id, "#text/1");
		_html("</div>");
		_subscribe($pending__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4"), "__tests__/template.marko/subscribe/pending#1");
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("<i>loading</i>");
	}, void 0, "__tests__/template.marko/content#4");
	_html(`<button>x</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/pending#6", pending);
	_scope($scope0_id, {
		"ClosureScopes:input_a/6": $wi__input_a && _unfilled_if($scope0_reason, 0) && $input_a__closures,
		"ClosureScopes:pending/7": $pending__closures
	}, "__tests__/template.marko", 0);
}, 1);
