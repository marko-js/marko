// tags/counter.marko
var counter_default = _template("d", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("d1", () => {
		const $scope1_id = _scope_id();
		let count = 0;
		const $return = count;
		_scope($scope1_id, { U: _resume_scoped(function(next) {
			count = next;
		}, "d0", $scope1_id) || void 0 });
		_resume_branch($scope1_id);
		return $return;
	});
	let count = _shared_return($shared);
	_shared_var($scope0_id, "d", $shared);
	_shared_scope($scope0_id, "c", $shared);
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "d2");
	_scope($scope0_id, { e: count });
});

// footer.marko
var footer_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	counter_default({});
});

// dialog.marko
var dialog_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	_html("<section>");
	counter_default({});
	_html("</section>");
});

// template.marko
const $Footer_withLoadAssets = withLoadAssets(() => footer_default, "b", flush, "_b", [{
	type: "visible",
	selector: "body"
}]);
withLoadAssets(() => dialog_default, "a", flush, "_a", [{ type: "idle" }]);
var template_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button id=open>open</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	$Footer_withLoadAssets({});
	_script($scope0_id, "c0");
	_scope($scope0_id, {});
}, 1);
