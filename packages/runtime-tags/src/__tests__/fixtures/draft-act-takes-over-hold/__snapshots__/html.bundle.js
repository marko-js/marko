// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let d = "source";
	const $waitFn = _resume_scoped(function() {
		d = "waiting";
		return new Promise((resolve) => globalThis.settle = resolve);
	}, "a0", $scope0_id);
	let [wait] = _action($scope0_id, "a2");
	const $stayFn = _resume_scoped(function() {
		d = "staying";
	}, "a1", $scope0_id);
	let [stay] = _action($scope0_id, "a3");
	_html(`<p>${_text_mark($scope0_id, "a", d)}</p><button>wait</button>${_el_mark($scope0_id, "b")}<button>stay</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a4");
	_script($scope0_id, "a5");
	_scope($scope0_id, {
		d,
		f: $waitFn,
		h: wait,
		i: $stayFn,
		k: stay
	});
}, 1);
