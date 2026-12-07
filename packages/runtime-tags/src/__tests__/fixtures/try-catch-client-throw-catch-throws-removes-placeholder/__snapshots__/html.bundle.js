// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 0;
	_html(`<button class=show>show</button>${_el_mark($scope0_id, "a")}<button class=inc>inc</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {}, $scope0_id, "c");
	_script($scope0_id, "a4");
	_scope($scope0_id, {
		e: n,
		f: $n__closures
	});
}, 1);
