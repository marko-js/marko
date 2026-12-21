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
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#2": [[
		[],
		["__tests__/template.marko/effect#1"],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `0${_w0}&D lDb%l b`)("")};${/*@__PURE__*/ ((_w0) => `${_w0}<p> </p><span>Seen <!></span><button>+</button>`)("")}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0, 1);
			let store = store_default({});
			_var($scope1_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/store#0");
			_patch_child_end();
			let count = 0;
			_html(`<p>${_text_mark($scope1_id, "#text/2", store.last)}</p><span>Seen ${_text_mark($scope1_id, "#text/3", count, 2)}</span><button>+</button>${_el_mark($scope1_id, "#button/4")}`);
			_script($scope1_id, "__tests__/template.marko/effect#1");
			const $countChange = store.set || void 0;
			_patch_let($scope1_id, "__tests__/template.marko/fill/count#3", count, $countChange, 0, 0);
			_patch_bind($scope1_id, "PatchWrite:TagVariableChange:count", $countChange, 0, 0);
			_scope($scope1_id, {
				count,
				"#childScope/0": _existing_scope($childScope),
				"TagVariableChange:count": $countChange
			}, "__tests__/template.marko", "1:2", {
				count: "4:8",
				"TagVariableChange:count": ["countChange", "4:8"]
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
