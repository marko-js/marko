// template.marko
const $template = "<button>set</button><p> </p><!><!>";
const $walks = " bD l%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content __tests__/template.marko_3_count#0:6/subscribe __tests__/template.marko_3_count#0:6_next#2/setup;D ;<span> </span>",
	"__tests__/template.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; bD l%;<button>set</button><p> </p><!><!>",
	"__tests__/template.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let $count__closures;
	let count = 1;
	_html(`<button>set</button>${_el_mark($scope0_id, "#button/0")}<p>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id();
		$count__closures ||= new Set();
		_await($scope1_id, "#text/0", resolveAfter(i, 1), (value) => {
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", resolveAfter(value + 1, 1), (next) => {
				const $scope3_id = _scope_id();
				_html(`<span>${_text_mark($scope3_id, "#text/0", count + next)}</span>`);
				_patch_write($scope3_id, "PatchWrite:next", next, 1);
				_subscribe($count__closures, _scope($scope3_id, { next }, "__tests__/template.marko", "7:6", { next: "7:12" }), "__tests__/template.marko_3_count#0:6/subscribe");
			}, 1, 0, 0, 0, 0, 0);
			_scope($scope2_id, {}, "__tests__/template.marko", "6:4");
		}, 1, 0, 0, 0, 0, 0);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2");
	}, 0, $scope0_id, "#text/2", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", 0, 0);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#6/fill", count);
	_scope($scope0_id, { "ClosureScopes:count/7": $count__closures }, "__tests__/template.marko", 0);
}, 1);
