// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6 __tests__/template.marko/subscribe/count#1 __tests__/template.marko/setup/count+v+w#7;D ;<span> </span>",
	"__tests__/template.marko/shell#5": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#6"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 !__tests__/template.marko/effect#0; b%;<button>set</button><!><!>",
	"__tests__/template.marko/shell#4": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#5"]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let $if_content__count__closures;
			let count = 1;
			_html(`<button>set</button>${_el_mark($scope1_id, "#button/0")}`);
			_for_of([1, 2], (i) => {
				const $scope2_id = _scope_id();
				$if_content__count__closures ||= new Set();
				_await($scope2_id, "#text/0", resolveAfter(i, 1), (v) => {
					const $scope3_id = _scope_id();
					_await($scope3_id, "#text/0", resolveAfter(i * 10, 2), (w) => {
						const $scope4_id = _scope_id();
						_html(`<span>${_text_mark($scope4_id, "#text/0", count + v + w)}</span>`);
						_patch_write($scope4_id, "PatchWrite:w", w, 1);
						_subscribe($if_content__count__closures, _scope($scope4_id, { w }, "__tests__/template.marko", "7:8", { w: "7:14" }), "__tests__/template.marko/subscribe/count#1");
					}, 1, 0, 0, 0, 0);
					_patch_write($scope3_id, "PatchWrite:v", v, 1);
					_scope($scope3_id, { v }, "__tests__/template.marko", "6:6", { v: "6:12" });
				}, 1, 0, 0, 0, 0);
				_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "5:4");
			}, 0, $scope1_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#4", 0, 0);
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_patch_let($scope1_id, "__tests__/template.marko/fill/count#3", count);
			_scope($scope1_id, { "ClosureScopes:count/3": $if_content__count__closures }, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
