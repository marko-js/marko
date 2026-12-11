// template.marko
const $template = "<button>add</button><!><!>";
const $walks = " b%c";
const $setup = [[[
	"PatchAwaitBody:#text/1",
	"__tests__/template.marko_1*content",
	"1"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content __tests__/template.marko_1_count#0:5/subscribe,",
	"__tests__/template.marko": [$setup, "; b%;<button>add</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	const $global$1 = $global();
	let count = 0;
	_html(`<button>add</button>${_el_mark($scope0_id, "#button/0")}`);
	_await($scope0_id, "#text/1", input.promise, (n) => {
		const $scope1_id = _scope_id();
		_script($scope1_id, "__tests__/template.marko_1_count#0:5_$global_brand#0:9", 0);
		_subscribe($count__closures, _scope($scope1_id, {}, "__tests__/template.marko", "3:2"), "__tests__/template.marko_1_count#0:5/subscribe", 0);
		_resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 0, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#5/fill", count);
	_scope($scope0_id, {
		count,
		"ClosureScopes:count/6": $count__closures
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
