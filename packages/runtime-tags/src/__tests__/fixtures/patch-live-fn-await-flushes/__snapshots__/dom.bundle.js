// template.marko
const $placeholder_content = _content$1("a5", "loading");
const $Use_content__fn__OR__where__script = _script_patch(_filled_id("a4 c d"), ($scope) => {
	{
		const el = document.getElementById("log");
		el.textContent += $scope.d + ":" + (el.last === $scope.c ? "same;" : "new;");
		el.last = $scope.c;
	}
});
const $fn = ($scope) => () => $scope.e;
_resumed[_filled_id("a0 e")] = $fn;
