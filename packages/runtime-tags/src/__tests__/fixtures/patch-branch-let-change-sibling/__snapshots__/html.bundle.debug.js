// tags/store.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = [[]];
_shells({ "__tests__/tags/store.marko": "^__tests__/tags/store.marko !," });
_stateful_return("__tests__/tags/store.marko");
var store_default = _template("__tests__/tags/store.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let last = 0;
	const $return = {
		last,
		set: _resume_scoped(function(next) {
			last = next;
		}, "__tests__/tags/store.marko/fn/$_return#0", $scope0_id)
	};
	_patch_let($scope0_id, "__tests__/tags/store.marko/fill/last#1", last);
	return $return;
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<main><h1> </h1><p>Last <!></p><!></main>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&E lDb%l%l`)("");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko": [$setup, `;${((_w0) => `0${_w0}&E lDb%l%l`)("")};${((_w0) => `${_w0}<main><h1> </h1><p>Last <!></p><!></main>`)("")}`],
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 __tests__/template.marko/setup/store_set#4!__tests__/template.marko/effect#1;Db%l ;<span>Seen <!></span><button>+</button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, 1);
	let store = store_default({});
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/store#0");
	_patch_child_end();
	_html(`<main><h1>${_text_mark($scope0_id, "#text/2", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1><p>Last ${_text_mark($scope0_id, "#text/3", store.last, 2)}</p>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let count = 0;
			_html(`<span>Seen ${_text_mark($scope1_id, "#text/0", count, 2)}</span><button>+</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/template.marko/effect#1");
			const $countChange = store.set || void 0;
			_patch_let($scope1_id, "__tests__/template.marko/fill/count#3", count, $countChange, 0, 0);
			_scope($scope1_id, {
				count,
				_: _scope_with_id($scope0_id),
				"TagVariableChange:count": $countChange
			}, "__tests__/template.marko", "5:4", {
				count: "6:10",
				"TagVariableChange:count": ["countChange", "6:10"]
			});
			return 0;
		}
	}, $scope0_id, "#text/4", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 1);
	_html("</main>");
	_scope($scope0_id, {
		store_set: _write_if($scope0_reason, 1) && store?.set,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { store_set: ["store.set", "1:8"] });
}, 1);
