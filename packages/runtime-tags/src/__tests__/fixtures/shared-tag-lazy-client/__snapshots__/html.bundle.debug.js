// tags/counter.marko
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/counter.marko_0_count#4/var", () => {
		const $scope1_id = _scope_id();
		let count = 0;
		const $return = count;
		_scope($scope1_id, { "#TagVariableChange": _resume_scoped(function(next) {
			count = next;
		}, "__tests__/tags/counter.marko_1/valueChange", $scope1_id) || void 0 }, "__tests__/tags/counter.marko", "1:2");
		_resume_branch($scope1_id);
		return $return;
	});
	let count = _shared_return($shared);
	_shared_var($scope0_id, "#scopeOffset/3", $shared);
	_shared_scope($scope0_id, "#shared/2", $shared);
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/counter.marko_0");
	_scope($scope0_id, { count }, "__tests__/tags/counter.marko", 0, { count: "1:9" });
});

// footer.marko
var footer_default = _template("__tests__/footer.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	counter_default({});
});

// dialog.marko
var dialog_default = _template("__tests__/dialog.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	counter_default({});
	_html("</section>");
});

// template.marko
const $Footer_withLoadAssets = withLoadAssets(() => footer_default, "__tests__/footer.marko", flush, "ready:__tests__/footer.marko", [{
	type: "visible",
	selector: "body"
}]);
const $Dialog_withLoadAssets = withLoadAssets(() => dialog_default, "__tests__/dialog.marko", flush, "ready:__tests__/dialog.marko", [{ type: "idle" }]);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button id=open>open</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			$Dialog_withLoadAssets({});
			_scope($scope1_id, {}, "__tests__/template.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	$Footer_withLoadAssets({});
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
