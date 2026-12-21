// template.marko
const $setup = [[["Pb", "a4"]], ["a0"]];
_shells({
	a4: "a4 a2,",
	a: [$setup, "; b%;<button>add</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = /* @__PURE__ */ new Set();
	$global();
	let count = 0;
	_html(`<button>add</button>${_el_mark($scope0_id, "a")}`);
	_await($scope0_id, "b", input.promise, (n) => {
		const $scope1_id = _scope_id();
		_script($scope1_id, "a1", 0);
		_subscribe($count__closures, _scope($scope1_id, {}), "a2", 0);
		_resume_branch($scope1_id);
	}, 1, 0, 1, $scope0_reason, 0);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a3", count);
	_scope($scope0_id, {
		f: count,
		g: $count__closures
	});
}, 1);
