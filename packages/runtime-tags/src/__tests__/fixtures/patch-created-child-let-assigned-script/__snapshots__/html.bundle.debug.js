// tags/probe.marko
const $template$1 = "<button>probe</button>";
const $walks$1 = " b";
const $setup$1 = [[], ["__tests__/tags/probe.marko/effect#0"]];
_shells({ "__tests__/tags/probe.marko": "__tests__/tags/probe.marko !__tests__/tags/probe.marko/effect#0; ;<button>probe</button>" });
var probe_default = _template("__tests__/tags/probe.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 5;
	const doubled = count * 2;
	_html(`<button>probe</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/probe.marko/effect#0");
	_script($scope0_id, "__tests__/tags/probe.marko/effect/count+doubled#1");
	_patch_let($scope0_id, "__tests__/tags/probe.marko/fill/count#2", count);
	_scope($scope0_id, {
		count,
		doubled
	}, "__tests__/tags/probe.marko", 0, {
		count: "1:6",
		doubled: "2:8"
	});
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b")};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			probe_default({});
			_patch_child_end();
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#0"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
