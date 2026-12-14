// template.marko
const $template = "<button>set</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content __tests__/template.marko_2_count#0:5/subscribe __tests__/template.marko_2_count#0:5_value#2/setup;D ;<span> </span>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button>set</button><!><!>",
	"__tests__/template.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let $count__closures;
	let count = 1;
	_html(`<button>set</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$count__closures ||= new Set();
			_await($scope1_id, "#text/0", resolveAfter(1, 1), (value) => {
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "#text/0", count + value)}</span>`);
				_patch_write($scope2_id, "PatchWrite:value", value, 1);
				_subscribe($count__closures, _scope($scope2_id, { value }, "__tests__/template.marko", "5:4", { value: "5:10" }), "__tests__/template.marko_2_count#0:5/subscribe");
			}, 1, 0, 0, 0, 0, 0);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#5/fill", count);
	_scope($scope0_id, {
		count: _write_if($scope0_reason, 0) && count,
		"ClosureScopes:count/6": $count__closures
	}, "__tests__/template.marko", 0, { count: "2:6" });
}, 1);
