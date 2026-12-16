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

// lazy.marko
var lazy_default = _template("__tests__/lazy.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	counter_default({});
});

// template.marko
const $Lazy_withLoadAssets = withLoadAssets(() => lazy_default, "__tests__/lazy.marko", flush, "ready:__tests__/lazy.marko", [{ type: "idle" }]);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	$Lazy_withLoadAssets({});
	counter_default({});
}, 1);
